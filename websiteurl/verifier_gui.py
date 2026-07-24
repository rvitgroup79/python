#!/usr/bin/env python3
"""
Website + Email pipeline — step-by-step GUI wizard.

Orchestrates the existing logic in websitechk.py and email_verifier.py and walks
you through it one gated step at a time (each step waits for you to click
"Continue" before the next begins):

  Step 1  Clean up the input CSV   (expand multi-email cells, strip junk,
                                    lowercase, dedupe)
  Step 2  Check websites           (active vs inactive) -> chunked files
  Step 3  Offline email pre-filter (syntax / disposable / dedupe) ->
                                    verify_these (send to paid tool) vs filtered_out

Everything is written into a tidy, named folder structure under your chosen
output location. Pure standard-library GUI (Tkinter) — no extra installs.

Run:  python verifier_gui.py
"""

from __future__ import annotations

import csv
import os
import queue
import subprocess
import sys
import threading
import traceback
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime

import tkinter as tk
from tkinter import ttk, filedialog, messagebox

# Make sure we can import the sibling modules regardless of cwd.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pandas as pd
import websitechk
import email_verifier


# --------------------------------------------------------------------------- #
# Folder / naming layout  (rename here if you ever want different names)
# --------------------------------------------------------------------------- #

# Where output goes. Empty = save right next to the input CSV (in the SAME
# folder you uploaded it from). Inside that folder, each run gets a campaign
# subfolder named after the CSV, so results stay together and easy to find.
# (Type a path into the Output-folder box to override this per run.)
DEFAULT_OUTPUT_BASE = ""

# ---- files/folders created inside each campaign folder --------------------- #
# Kept intentionally minimal (user asked for few files). Only these three
# deliverable folders + two tiny single files are produced. NO intermediate
# website-status files (held in memory), NO filtered-out files (counted only),
# and 04 holds ONLY Active stores that have no email.
SUMMARY_FILENAME = "00_Summary_Report.csv"   # the stats file (totals / done / left)
CLEANED_FILENAME = "01_Cleaned_Input.csv"    # all rows after cleanup (expanded)

DIR_ACTIVE_READY   = "02_Active_Ready_For_Reoon"    # (1) SEND to Reoon
DIR_INACTIVE_READY = "03_Inactive_Ready_For_Reoon"  # (2) inactive, valid email, ready
DIR_NO_EMAIL       = "04_Stores_Without_Email"      # (3) ACTIVE stores with no email

# File-name prefixes inside those folders (files roll to _001, _002, …).
SUF_READY   = "ready"            # active_ready_NNN.csv / inactive_ready_NNN.csv
SUF_NOEMAIL = "no_email"         # active_no_email_NNN.csv (active only)

NAME_ACTIVE   = "active"
NAME_INACTIVE = "inactive"

LABEL_ACTIVE   = "Active"
LABEL_INACTIVE = "Inactive"


# --------------------------------------------------------------------------- #
# Small helpers
# --------------------------------------------------------------------------- #

class RotatingCsvWriter:
    """Writes dict rows into <directory>/<prefix>_NNN.csv, rolling to a new file
    every `records_per_file` rows."""

    def __init__(self, directory, prefix, fieldnames, records_per_file, log):
        self.directory = directory
        self.prefix = prefix
        self.fieldnames = fieldnames
        self.records_per_file = records_per_file
        self.log = log
        self.idx = 0
        self.count = 0
        self.total = 0
        self.file = None
        self.writer = None
        os.makedirs(directory, exist_ok=True)

    def _roll(self):
        if self.file is not None:
            self.file.close()
        self.idx += 1
        self.count = 0
        path = os.path.join(self.directory, f"{self.prefix}_{self.idx:03d}.csv")
        self.file = open(path, "w", newline="", encoding="utf-8")
        self.writer = csv.DictWriter(self.file, fieldnames=self.fieldnames,
                                     extrasaction="ignore")
        self.writer.writeheader()
        self.log(f"   + {path}")

    def write(self, row):
        if self.writer is None or self.count >= self.records_per_file:
            self._roll()
        self.writer.writerow(row)
        self.count += 1
        self.total += 1

    def close(self):
        if self.file is not None:
            self.file.close()


class _StdoutToQueue:
    """Temporarily redirect print() output into the GUI log."""

    def __init__(self, log):
        self.log = log
        self._buf = ""

    def write(self, text):
        self._buf += text
        while "\n" in self._buf:
            line, self._buf = self._buf.split("\n", 1)
            if line.strip():
                self.log(line)

    def flush(self):
        if self._buf.strip():
            self.log(self._buf)
        self._buf = ""


def find_csv_files(directory, prefix=None):
    """CSV files in `directory`, optionally only those named '<prefix>_*.csv'."""
    out = []
    if os.path.isdir(directory):
        for name in sorted(os.listdir(directory)):
            if not name.lower().endswith(".csv"):
                continue
            if prefix and not name.startswith(prefix + "_"):
                continue
            out.append(os.path.join(directory, name))
    return out


# --------------------------------------------------------------------------- #
# The wizard
# --------------------------------------------------------------------------- #

class WizardApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Website + Email Verification Pipeline")
        self.geometry("860x680")
        self.minsize(760, 600)

        self.q: queue.Queue = queue.Queue()
        self.busy = False

        # shared state across steps
        self.input_file = tk.StringVar()
        self.output_base = tk.StringVar(value=DEFAULT_OUTPUT_BASE)
        self.campaign = tk.StringVar()
        self.dest_preview = tk.StringVar(value="")
        self.output_base.trace_add("write", lambda *a: self._update_dest_preview())
        self.campaign.trace_add("write", lambda *a: self._update_dest_preview())
        self.url_col = tk.StringVar(value="domain")
        self.email_col = tk.StringVar(value="emails")
        self.records_per_file = tk.IntVar(value=25000)
        self.noemail_per_file = tk.IntVar(value=5000)   # 04 files kept small
        self.workers = tk.IntVar(value=20)
        self.dedupe = tk.BooleanVar(value=True)
        self.reject_roles_enabled = tk.BooleanVar(value=True)
        self.verify_active = tk.BooleanVar(value=True)
        self.verify_inactive = tk.BooleanVar(value=True)

        self.run_dir = None
        self.clean_df = None
        self.url_col_actual = None
        self.email_col_actual = None
        self.rows_active = []
        self.rows_inactive = []

        self._build_chrome()
        self.show_step1()
        self.after(100, self._poll_queue)

    # ---- persistent chrome (header, content area, log, progress) ---------- #

    def _build_chrome(self):
        # Top toolbar — always visible so the standalone Email Extractor can be
        # launched at ANY time, independently of where you are in the wizard.
        toolbar = ttk.Frame(self)
        toolbar.pack(fill="x", padx=16, pady=(10, 0))
        ttk.Button(toolbar, text="🔎  Open Email Extractor",
                   command=self._launch_extractor).pack(side="right")
        ttk.Button(toolbar, text="✅  Filter emails → Reoon-ready",
                   command=self._filter_emails_file).pack(side="right", padx=8)

        self.header = ttk.Label(self, text="", font=("Segoe UI", 15, "bold"))
        self.header.pack(anchor="w", padx=16, pady=(10, 0))
        self.subhead = ttk.Label(self, text="", foreground="#555")
        self.subhead.pack(anchor="w", padx=16, pady=(0, 8))

        self.content = ttk.Frame(self)
        self.content.pack(fill="x", padx=16, pady=4)

        # log + progress at the bottom, always visible
        bottom = ttk.LabelFrame(self, text="Progress log")
        bottom.pack(fill="both", expand=True, padx=16, pady=(8, 4))
        self.logbox = tk.Text(bottom, height=12, wrap="word", state="disabled",
                              font=("Consolas", 9), background="#101418",
                              foreground="#d6dde6")
        scroll = ttk.Scrollbar(bottom, command=self.logbox.yview)
        self.logbox.configure(yscrollcommand=scroll.set)
        self.logbox.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

        self.progress = ttk.Progressbar(self, mode="determinate")
        self.progress.pack(fill="x", padx=16, pady=(0, 2))
        self.statusline = ttk.Label(self, text="Ready.", foreground="#333")
        self.statusline.pack(anchor="w", padx=16, pady=(0, 10))

    def _launch_extractor(self):
        """Start email_extractor_gui.py as a separate, independent process."""
        script = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                              "email_extractor_gui.py")
        if not os.path.isfile(script):
            messagebox.showerror("Not found",
                                 f"Could not find:\n{script}")
            return
        # Prefer pythonw.exe (no extra console window) when available.
        exe = sys.executable
        pyw = os.path.join(os.path.dirname(exe), "pythonw.exe")
        if os.path.isfile(pyw):
            exe = pyw
        try:
            subprocess.Popen([exe, script], cwd=os.path.dirname(script))
            self.set_status("Launched the Email Extractor in a separate window.")
            self.log("Opened Email Extractor (separate process).")
        except Exception as e:
            messagebox.showerror("Launch failed", str(e))

    def _filter_emails_file(self):
        """Upload any emails CSV (e.g. the merged extracted emails) and turn it
        into ONE Reoon-ready file: validate, drop invalid/role, remove dupes."""
        if self.busy:
            messagebox.showinfo("Busy", "A task is already running — please wait.")
            return
        path = filedialog.askopenfilename(
            title="Select an emails CSV to filter & validate",
            filetypes=[("CSV files", "*.csv"), ("All", "*.*")])
        if not path:
            return
        default_out = os.path.splitext(path)[0] + "_reoon_ready.csv"
        out = filedialog.asksaveasfilename(
            title="Save Reoon-ready file", initialdir=os.path.dirname(path),
            initialfile=os.path.basename(default_out), defaultextension=".csv",
            filetypes=[("CSV files", "*.csv")])
        if not out:
            return

        reject_roles = (email_verifier.load_reject_roles()
                        if self.reject_roles_enabled.get() else None)
        dedupe = self.dedupe.get()
        self.set_status("Filtering & validating emails…")
        self.log("=" * 60)
        self.log(f"[filter] {path}")
        if reject_roles:
            self.log(f"   deleting {len(reject_roles)} role types; dedupe={dedupe}")
        self._filter_result = None

        def work():
            self._filter_result = email_verifier.filter_file(
                path, out, reject_roles=reject_roles, dedupe=dedupe, log=self.log)

        self.run_worker(work, self._filter_file_done)

    def _filter_file_done(self):
        r = self._filter_result or {}
        self.set_status(f"Filtered — {r.get('clean', 0)} clean emails ready for Reoon.")
        reasons = r.get("reasons", {})
        rtxt = "".join(f"   - {k}: {v}\n" for k, v in reasons.items() if v)
        out = r.get("output", "")
        if messagebox.askyesno(
                "Reoon-ready file created",
                f"Clean (send to Reoon) : {r.get('clean', 0)}\n"
                f"Filtered out           : {r.get('filtered', 0)}\n"
                + (rtxt if rtxt else "")
                + f"Rows with no email     : {r.get('no_email', 0)}\n\n"
                f"Saved: {os.path.basename(out)}\n\nOpen the folder?"):
            os.startfile(os.path.dirname(os.path.abspath(out)))

    def _clear_content(self):
        for w in self.content.winfo_children():
            w.destroy()

    # ---- logging / progress (thread-safe via queue) ---------------------- #

    def log(self, msg):
        self.q.put(("log", msg))

    def set_status(self, msg):
        self.q.put(("status", msg))

    def set_progress(self, done, total):
        self.q.put(("progress", done, total))

    def _poll_queue(self):
        try:
            while True:
                item = self.q.get_nowait()
                kind = item[0]
                if kind == "log":
                    self.logbox.configure(state="normal")
                    self.logbox.insert("end", item[1] + "\n")
                    self.logbox.see("end")
                    self.logbox.configure(state="disabled")
                elif kind == "status":
                    self.statusline.configure(text=item[1])
                elif kind == "progress":
                    done, total = item[1], item[2]
                    self.progress.configure(maximum=max(total, 1), value=done)
                elif kind == "done":
                    self.busy = False
                    item[1]()        # success callback (runs in main thread)
                elif kind == "error":
                    self.busy = False
                    messagebox.showerror("Error", item[1])
                    self.set_status("Error — see log.")
        except queue.Empty:
            pass
        self.after(100, self._poll_queue)

    def run_worker(self, target, on_done):
        """Run `target()` in a thread; call on_done() in main thread on success."""
        if self.busy:
            return
        self.busy = True

        def wrapped():
            try:
                target()
                self.q.put(("done", on_done))
            except Exception:
                self.q.put(("error", traceback.format_exc()))

        threading.Thread(target=wrapped, daemon=True).start()

    # --------------------------------------------------------------------- #
    # STEP 1 — setup + cleanup
    # --------------------------------------------------------------------- #

    def show_step1(self):
        self._clear_content()
        self.header.configure(text="Step 1 of 3 — Clean up the input CSV")
        self.subhead.configure(
            text="Expand multi-email cells, strip junk, lowercase, and remove "
                 "duplicates. All original columns are kept.")

        f = self.content
        r = 0
        ttk.Label(f, text="Input CSV:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.input_file, width=70).grid(row=r, column=1, sticky="we")
        ttk.Button(f, text="Browse…", command=self._pick_input).grid(row=r, column=2, padx=4)
        r += 1
        ttk.Label(f, text="Output folder:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.output_base, width=70).grid(row=r, column=1, sticky="we")
        ttk.Button(f, text="Browse…", command=self._pick_output).grid(row=r, column=2, padx=4)
        r += 1
        ttk.Label(f, text="Campaign name:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.campaign, width=40).grid(row=r, column=1, sticky="w")
        r += 1
        ttk.Label(f, text="URL column:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.url_col, width=20).grid(row=r, column=1, sticky="w")
        r += 1
        ttk.Label(f, text="Email column:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.email_col, width=20).grid(row=r, column=1, sticky="w")
        r += 1
        ttk.Label(f, textvariable=self.dest_preview, foreground="#0a7a3c",
                  wraplength=760, justify="left").grid(
            row=r, column=0, columnspan=3, sticky="w", pady=(4, 0))
        r += 1

        f.columnconfigure(1, weight=1)
        self.btn_step1 = ttk.Button(f, text="▶  Run cleanup", command=self._run_cleanup)
        self.btn_step1.grid(row=r, column=1, sticky="w", pady=12)
        self._update_dest_preview()

    def _compute_run_dir(self):
        """Campaign folder path. Defaults to the input CSV's own folder (so output
        lands next to the file you uploaded). Guards against double-nesting when
        the chosen output folder already ends with the campaign name."""
        base = self.output_base.get().strip()
        if not base:
            inp = self.input_file.get().strip()
            base = os.path.dirname(os.path.abspath(inp)) if inp else os.getcwd()
        base = os.path.normpath(base)
        camp = self.campaign.get().strip()
        if not camp:
            return base
        if os.path.basename(base).lower() == camp.lower():
            return base
        return os.path.join(base, camp)

    def _update_dest_preview(self):
        try:
            self.dest_preview.set("Files will be saved to:   " + self._compute_run_dir())
        except Exception:
            pass

    def _pick_input(self):
        path = filedialog.askopenfilename(
            title="Select input CSV", filetypes=[("CSV files", "*.csv"), ("All", "*.*")])
        if path:
            self.input_file.set(path)
            # default the output to the SAME folder the CSV was uploaded from
            if not self.output_base.get():
                self.output_base.set(os.path.dirname(os.path.abspath(path)))
            if not self.campaign.get():
                base = os.path.splitext(os.path.basename(path))[0]
                self.campaign.set(base)
            self._update_dest_preview()

    def _pick_output(self):
        path = filedialog.askdirectory(title="Select base output folder "
                                             "(a campaign subfolder is created inside)")
        if path:
            self.output_base.set(path)

    def _run_cleanup(self):
        inp = self.input_file.get().strip()
        if not inp or not os.path.isfile(inp):
            messagebox.showwarning("Missing input", "Please choose a valid input CSV.")
            return
        if not self.campaign.get().strip():
            self.campaign.set(datetime.now().strftime("run_%Y%m%d_%H%M"))

        self.run_dir = self._compute_run_dir()
        os.makedirs(self.run_dir, exist_ok=True)
        self.btn_step1.configure(state="disabled")
        self.set_status("Cleaning up…")
        self.log("=" * 60)
        self.log(f"Run folder: {self.run_dir}")

        def work():
            old = sys.stdout
            sys.stdout = _StdoutToQueue(self.log)
            try:
                df, ucol, ecol = websitechk.expand_emails(
                    inp, self.url_col.get(), self.email_col.get())
            finally:
                sys.stdout = old
            out = os.path.join(self.run_dir, CLEANED_FILENAME)
            df.to_csv(out, index=False)
            self.clean_df = df
            self.url_col_actual = ucol
            self.email_col_actual = ecol
            self.clean_stats = dict(websitechk.LAST_RUN_STATS)
            self.log(f"Saved cleaned file -> {out}  ({len(df)} rows)")

        self.run_worker(work, self._cleanup_done)

    def _cleanup_done(self):
        self.set_status(f"Cleanup complete — {len(self.clean_df)} rows ready.")
        self._gate("Cleanup finished. Continue to website checking?",
                   "▶  Continue to Step 2: Check websites", self.show_step2)

    # --------------------------------------------------------------------- #
    # STEP 2 — website check
    # --------------------------------------------------------------------- #

    def show_step2(self):
        self._clear_content()
        self.header.configure(text="Step 2 of 3 — Check websites (Active / Inactive)")
        self.subhead.configure(
            text="Each site is checked (DNS + HTTP + dead-store content). Results "
                 "are split into Active and Inactive files, chunked by your size.")

        f = self.content
        ttk.Label(f, text="Records per file:").grid(row=0, column=0, sticky="w", pady=4)
        ttk.Spinbox(f, from_=1000, to=1000000, increment=1000, width=12,
                    textvariable=self.records_per_file).grid(row=0, column=1, sticky="w")
        ttk.Label(f, text="(e.g. 25000 — a new file starts after this many rows)",
                  foreground="#777").grid(row=0, column=2, sticky="w", padx=8)

        ttk.Label(f, text="Parallel workers:").grid(row=1, column=0, sticky="w", pady=4)
        ttk.Spinbox(f, from_=1, to=100, increment=1, width=12,
                    textvariable=self.workers).grid(row=1, column=1, sticky="w")

        ttk.Label(f, text=f"To check: {len(self.clean_df)} rows",
                  font=("Segoe UI", 10, "bold")).grid(row=2, column=0, columnspan=2,
                                                       sticky="w", pady=(10, 4))
        self.btn_step2 = ttk.Button(f, text="▶  Run website check",
                                    command=self._run_websites)
        self.btn_step2.grid(row=3, column=1, sticky="w", pady=10)

    def _run_websites(self):
        nworkers = max(1, self.workers.get())
        self.btn_step2.configure(state="disabled")
        self.set_status("Checking websites…")

        rows = self.clean_df.to_dict("records")
        total = len(rows)
        websitechk.URL_COLUMN = self.url_col_actual    # check_url reads this global

        def work():
            # Results are held in memory and passed straight to Step 3 — no
            # intermediate files written (keeps the output folder tidy).
            active, inactive = [], []
            done = 0
            self.log(f"Checking {total} sites with {nworkers} workers…")
            with ThreadPoolExecutor(max_workers=nworkers) as ex:
                futs = {ex.submit(websitechk.check_url, row): row for row in rows}
                for fut in as_completed(futs):
                    res = fut.result()
                    if res.get("Status") == "Active":
                        res["Status"] = LABEL_ACTIVE
                        active.append(res)
                    else:
                        res["Status"] = LABEL_INACTIVE
                        inactive.append(res)
                    done += 1
                    if done % 50 == 0 or done == total:
                        self.set_progress(done, total)
                        self.set_status(f"Checked {done}/{total} "
                                        f"— {len(active)} active, {len(inactive)} inactive")
            self.rows_active = active
            self.rows_inactive = inactive
            self._w_active, self._w_inactive = len(active), len(inactive)
            self.log(f"Active: {len(active)}  |  Inactive: {len(inactive)}")

        self.run_worker(work, self._websites_done)

    def _websites_done(self):
        self.set_status(f"Website check complete — {self._w_active} active, "
                        f"{self._w_inactive} inactive.")
        self._gate("Website checking finished. Continue to email pre-filtering?",
                   "▶  Continue to Step 3: Email pre-filter", self.show_step3)

    # --------------------------------------------------------------------- #
    # STEP 3 — offline email pre-filter
    # --------------------------------------------------------------------- #

    def show_step3(self):
        self._clear_content()
        self.header.configure(text="Step 3 of 3 — Sort emails into the deliverable folders")
        self.subhead.configure(
            text="Free offline checks (syntax, disposable, role, dedupe). Valid "
                 "emails → the Ready_For_Reoon folders. Junk/duplicate/role are "
                 "just counted (not saved). 04_Stores_Without_Email keeps ONLY "
                 "Active stores that have no email.")

        f = self.content
        ttk.Checkbutton(f, text="Process Active stores",
                        variable=self.verify_active).grid(row=0, column=0, sticky="w", pady=2)
        ttk.Checkbutton(f, text="Process Inactive stores",
                        variable=self.verify_inactive).grid(row=1, column=0, sticky="w", pady=2)
        ttk.Checkbutton(f, text="Remove duplicates (incl. Gmail dot/+tag aliases)",
                        variable=self.dedupe).grid(row=2, column=0, sticky="w", pady=(8, 2))

        ttk.Checkbutton(f, text="Delete role-based emails (noreply@, billing@, "
                               "legal@ …) — not sent to the paid tool",
                        variable=self.reject_roles_enabled).grid(
            row=3, column=0, sticky="w", pady=2)
        ttk.Button(f, text="Manage list…", command=self._manage_roles).grid(
            row=3, column=1, sticky="w")

        ttk.Label(f, text="Records per Ready file:").grid(row=4, column=0, sticky="w", pady=(8, 2))
        ttk.Spinbox(f, from_=1000, to=1000000, increment=1000, width=12,
                    textvariable=self.records_per_file).grid(row=4, column=1, sticky="w")

        ttk.Label(f, text="Records per No-Email file:").grid(row=5, column=0, sticky="w", pady=(2, 2))
        ttk.Spinbox(f, from_=500, to=100000, increment=500, width=12,
                    textvariable=self.noemail_per_file).grid(row=5, column=1, sticky="w")
        ttk.Label(f, text="(smaller = easier email extraction; default 5000)",
                  foreground="#777").grid(row=5, column=2, sticky="w", padx=8)

        self.btn_step3 = ttk.Button(f, text="▶  Run email pre-filter",
                                    command=self._run_emails)
        self.btn_step3.grid(row=6, column=1, sticky="w", pady=12)

    def _manage_roles(self):
        """Editor for the reject-role list (persisted to role_blocklist.txt)."""
        win = tk.Toplevel(self)
        win.title("Role-based emails to delete")
        win.geometry("420x520")
        win.transient(self)
        ttk.Label(win, text="One role local-part per line (the part before '@').\n"
                            "These addresses are dropped (not sent to the paid "
                            "tool).", justify="left",
                  foreground="#555").pack(anchor="w", padx=12, pady=(10, 6))
        txt = tk.Text(win, wrap="none", font=("Consolas", 10))
        scroll = ttk.Scrollbar(win, command=txt.yview)
        txt.configure(yscrollcommand=scroll.set)
        txt.pack(side="left", fill="both", expand=True, padx=(12, 0), pady=6)
        scroll.pack(side="left", fill="y", pady=6)
        txt.insert("1.0", "\n".join(sorted(email_verifier.load_reject_roles())))

        btns = ttk.Frame(win)
        btns.pack(side="right", fill="y", padx=8, pady=6)

        def do_save():
            roles = {ln.strip().lower() for ln in
                     txt.get("1.0", "end").splitlines() if ln.strip()}
            email_verifier.save_reject_roles(roles)
            messagebox.showinfo("Saved", f"{len(roles)} roles saved.", parent=win)
            win.destroy()

        def do_reset():
            txt.delete("1.0", "end")
            txt.insert("1.0", "\n".join(sorted(
                email_verifier.DEFAULT_REJECT_ROLE_LOCALS)))

        ttk.Button(btns, text="Save", command=do_save).pack(fill="x", pady=2)
        ttk.Button(btns, text="Reset to defaults", command=do_reset).pack(fill="x", pady=2)
        ttk.Button(btns, text="Cancel", command=win.destroy).pack(fill="x", pady=2)

    def _run_emails(self):
        sets = []
        if self.verify_active.get():
            sets.append(NAME_ACTIVE)
        if self.verify_inactive.get():
            sets.append(NAME_INACTIVE)
        if not sets:
            messagebox.showwarning("Nothing selected", "Pick at least one set to process.")
            return

        rpf = max(1, self.records_per_file.get())
        noemail_rpf = max(1, self.noemail_per_file.get())
        dedupe = self.dedupe.get()
        run_dir = self.run_dir
        disposable = set(email_verifier.DISPOSABLE_DOMAINS)
        reject_roles = (email_verifier.load_reject_roles()
                        if self.reject_roles_enabled.get() else None)
        if reject_roles:
            self.log(f"Deleting {len(reject_roles)} role types "
                     f"(noreply@, billing@, …) — dropped, not saved.")
        self.btn_step3.configure(state="disabled")
        self.set_status("Sorting emails…")
        self._totals = {}
        self._reasons = {}

        rows_by_set = {NAME_ACTIVE: self.rows_active,
                       NAME_INACTIVE: self.rows_inactive}
        ready_dir = {NAME_ACTIVE: os.path.join(run_dir, DIR_ACTIVE_READY),
                     NAME_INACTIVE: os.path.join(run_dir, DIR_INACTIVE_READY)}
        noemail_dir = os.path.join(run_dir, DIR_NO_EMAIL)
        ecol = self.email_col_actual

        def work():
            for set_name in sets:
                rows = rows_by_set.get(set_name, [])
                if not rows:
                    self.log(f"(no {set_name} stores, skipping)")
                    continue
                self.log(f"\n── Sorting {set_name} stores ({len(rows)} rows) ──")

                # Only ACTIVE stores without an email are kept (04); inactive
                # no-email stores are dropped. Filtered emails (junk/role/dupe)
                # are counted but NOT written to disk.
                keep_noemail = (set_name == NAME_ACTIVE)
                seen = set()
                clean_n = rej_n = noemail_n = noemail_dropped = 0
                reasons = {"bad_syntax": 0, "invalid_tld": 0, "disposable": 0,
                           "role": 0, "duplicate": 0}
                out_fields = list(rows[0].keys()) + ["vr_status", "vr_role",
                                                     "vr_disposable"]
                rw = RotatingCsvWriter(ready_dir[set_name], f"{set_name}_{SUF_READY}",
                                       out_fields, rpf, self.log)
                nw = (RotatingCsvWriter(noemail_dir, f"{set_name}_{SUF_NOEMAIL}",
                                        out_fields, noemail_rpf, self.log)
                      if keep_noemail else None)
                for row in rows:
                    emails = email_verifier.extract_emails(row.get(ecol, ""))
                    if not emails:
                        if keep_noemail:
                            nw.write({**row, "vr_status": "no_email",
                                      "vr_role": "", "vr_disposable": ""})
                            noemail_n += 1
                        else:
                            noemail_dropped += 1
                        continue
                    for em in emails:
                        res = email_verifier.check(em, disposable, reject_roles)
                        if dedupe and res.bucket == "clean":
                            if res.canonical in seen:
                                res.bucket, res.status = "rejected", "duplicate"
                            else:
                                seen.add(res.canonical)
                        if res.bucket == "clean":
                            rw.write({**row, ecol: res.email, "vr_status": res.status,
                                      "vr_role": "yes" if res.is_role else "",
                                      "vr_disposable": "yes" if res.is_disposable else ""})
                            clean_n += 1
                        else:
                            rej_n += 1              # counted only, not written
                            if res.status in reasons:
                                reasons[res.status] += 1
                rw.close()
                if nw:
                    nw.close()

                emailed = clean_n + rej_n
                saved = (100 * rej_n / emailed) if emailed else 0
                self._totals[set_name] = (clean_n, rej_n, noemail_n, saved,
                                          noemail_dropped)
                self._reasons[set_name] = reasons
                extra = (f", no_email(kept)={noemail_n}" if keep_noemail
                         else f", no_email(dropped)={noemail_dropped}")
                self.log(f"{set_name}: ready={clean_n}, filtered={rej_n}{extra} "
                         f"({saved:.1f}% credits saved)")

            self._write_summary()

        self.run_worker(work, self._emails_done)

    # --------------------------------------------------------------------- #
    # Summary / stats report
    # --------------------------------------------------------------------- #

    def _write_summary(self):
        """Write 00_Summary_Report.csv — totals, what was done, what's left."""
        cs = getattr(self, "clean_stats", {}) or {}
        rows = [("Metric", "Value"),
                ("Campaign", self.campaign.get().strip()),
                ("Input file", self.input_file.get().strip()),
                ("Processed at", datetime.now().strftime("%Y-%m-%d %H:%M")),
                ("", ""),
                ("Original input rows", cs.get("original_rows", "")),
                ("Rows after cleaning (expanded, deduped)", cs.get("final_rows",
                    len(self.clean_df) if self.clean_df is not None else "")),
                ("Duplicate (website,email) rows removed", cs.get("removed_duplicates", "")),
                ("", ""),
                ("Active stores (checked)", getattr(self, "_w_active", "")),
                ("Inactive stores (checked)", getattr(self, "_w_inactive", "")),
                ("", "")]

        tot_ready = tot_filt = tot_noemail = 0
        for set_name in (NAME_ACTIVE, NAME_INACTIVE):
            if set_name not in self._totals:
                continue
            c, r, n, s, dropped = self._totals[set_name]
            tot_ready += c
            tot_filt += r
            tot_noemail += n
            label = "Active" if set_name == NAME_ACTIVE else "Inactive"
            rows.append((f"{label}: ready for Reoon", c))
            rows.append((f"{label}: filtered out (not saved)", r))
            if set_name == NAME_ACTIVE:
                rows.append((f"{label}: stores without email (kept)", n))
            else:
                rows.append((f"{label}: stores without email (dropped)", dropped))
            reasons = self._reasons.get(set_name, {})
            for reason, cnt in reasons.items():
                if cnt:
                    rows.append((f"{label}:   - filtered ({reason})", cnt))
            rows.append(("", ""))

        emailed = tot_ready + tot_filt
        pct = (100 * tot_filt / emailed) if emailed else 0
        rows += [
            ("TOTAL ready for Reoon (Active + Inactive)", tot_ready),
            ("TOTAL Active stores without email (kept)", tot_noemail),
            ("TOTAL filtered out (credits saved)", tot_filt),
            ("Credits saved (%)", f"{pct:.1f}%"),
        ]

        path = os.path.join(self.run_dir, SUMMARY_FILENAME)
        try:
            with open(path, "w", newline="", encoding="utf-8") as f:
                csv.writer(f).writerows(rows)
            self.log(f"\nSummary report -> {path}")
        except Exception as e:
            self.log(f"(could not write summary: {e})")
        self._summary_path = path

    def _emails_done(self):
        self.set_status("All steps complete.")
        self._clear_content()
        self.header.configure(text="✓ Pipeline complete")
        self.subhead.configure(text="Your files are organised in the campaign folder below.")
        f = self.content

        tot_ready = sum(v[0] for v in self._totals.values())
        tot_filt = sum(v[1] for v in self._totals.values())
        tot_noemail = sum(v[2] for v in self._totals.values())
        act = self._totals.get(NAME_ACTIVE, (0, 0, 0, 0, 0))
        ina = self._totals.get(NAME_INACTIVE, (0, 0, 0, 0, 0))

        lines = [f"Campaign folder:  {self.run_dir}",
                 "",
                 f"(1) {DIR_ACTIVE_READY}\\      -> SEND to Reoon        ({act[0]} rows)",
                 f"(2) {DIR_INACTIVE_READY}\\  -> inactive, ready       ({ina[0]} rows)",
                 f"(3) {DIR_NO_EMAIL}\\          -> Active, no email     ({tot_noemail} rows)",
                 f"    {SUMMARY_FILENAME}                   -> full stats report",
                 "",
                 f"TOTAL ready for Reoon: {tot_ready}   |   filtered out (not saved): {tot_filt}",
                 "",
                 "Need emails for the 'Stores_Without_Email' files?",
                 "Use the Email Extractor (🔎 button, top-right)."]
        ttk.Label(f, text="\n".join(lines), justify="left",
                  font=("Consolas", 9)).grid(row=0, column=0, columnspan=3,
                                             sticky="w", pady=6)
        ttk.Button(f, text="📂  Open campaign folder",
                   command=lambda: os.startfile(self.run_dir)).grid(
            row=1, column=0, sticky="w", pady=6)
        ttk.Button(f, text="📄  Open summary report",
                   command=lambda: os.startfile(getattr(self, "_summary_path",
                                                        self.run_dir))).grid(
            row=1, column=1, sticky="w", pady=6, padx=8)
        ttk.Button(f, text="↺  Start a new run",
                   command=self.show_step1).grid(row=1, column=2, sticky="w", pady=6)

    # --------------------------------------------------------------------- #
    # Gate between steps (the "ask permission to continue" control)
    # --------------------------------------------------------------------- #

    def _gate(self, message, button_text, next_step):
        self._clear_content()
        f = self.content
        ttk.Label(f, text=message, font=("Segoe UI", 11)).grid(
            row=0, column=0, sticky="w", pady=(6, 10))
        ttk.Button(f, text=button_text, command=next_step).grid(
            row=1, column=0, sticky="w")


if __name__ == "__main__":
    WizardApp().mainloop()
