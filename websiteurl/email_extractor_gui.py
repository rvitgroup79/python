#!/usr/bin/env python3
"""
Email Extractor — SEPARATE, standalone tool (not part of the main pipeline).

The main pipeline (verifier_gui.py) deliberately does NOT crawl websites, because
crawling is slow and would stall the run. Instead it drops rows with no email into
`*_no_email_*.csv` files. Run THIS tool on those files (or any CSV) whenever you
like — it crawls each site to try to find an email.

Two ways to run:
  • Run here          — crawl in this window; you watch it live (closing the
                        window stops it).
  • Run in background — launch a detached worker that keeps running even if you
                        close this window. It writes results incrementally and
                        pops a "done" notification when finished. Reopen this
                        tool any time to see live status of background jobs.

Uses the crawler in ../email_extractor via the email_scraper.py adapter, and the
shared logic in email_extract_core.py (same as the background worker).

Run:  python email_extractor_gui.py
"""

from __future__ import annotations

import json
import os
import queue
import subprocess
import sys
import threading
import time
import traceback

import tkinter as tk
from tkinter import ttk, filedialog, messagebox

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import email_scraper
import email_extract_core as core

DEFAULT_WORKERS = 20
DEFAULT_PAGES = 60      # deep engine: crawl many pages per site for max recall
_THIS_DIR = os.path.dirname(os.path.abspath(__file__))
WORKER_SCRIPT = os.path.join(_THIS_DIR, "email_extract_worker.py")
REGISTRY_FILE = os.path.join(_THIS_DIR, ".extractor_jobs.json")

# Deliverable #4 lives in this folder. When the input is a campaign's
# "04_Stores_Without_Email" file, output nests under the SAME campaign so the
# whole run stays together: <campaign>/06_Extracted_Emails/<name>_extracted.csv
EXTRACT_DIR_NAME = "06_Extracted_Emails"
NO_EMAIL_DIR_NAME = "04_Stores_Without_Email"


def default_output_for(input_path: str) -> str:
    """Structured default output path for a chosen input file."""
    d = os.path.dirname(os.path.abspath(input_path))
    stem = os.path.splitext(os.path.basename(input_path))[0]
    if os.path.basename(d) == NO_EMAIL_DIR_NAME:
        # inside a campaign -> put alongside the other numbered folders
        out_dir = os.path.join(os.path.dirname(d), EXTRACT_DIR_NAME)
    else:
        out_dir = os.path.join(d, EXTRACT_DIR_NAME)
    return os.path.join(out_dir, f"{stem}_extracted.csv")


class ExtractorApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("Email Extractor (standalone)")
        self.geometry("880x760")
        self.minsize(760, 660)

        self.q: queue.Queue = queue.Queue()
        self.busy = False

        self.input_file = tk.StringVar()
        self.output_file = tk.StringVar()
        self.url_col = tk.StringVar(value="website")
        self.email_col = tk.StringVar(value="emails")
        self.workers = tk.IntVar(value=DEFAULT_WORKERS)
        self.pages = tk.IntVar(value=DEFAULT_PAGES)
        self.only_missing = tk.BooleanVar(value=True)
        self.prefilter = tk.BooleanVar(value=True)

        self._build_ui()
        self._refresh_jobs()
        self.after(100, self._poll_queue)

    # ------------------------------------------------------------------ UI
    def _build_ui(self):
        ttk.Label(self, text="Email Extractor", font=("Segoe UI", 15, "bold")).pack(
            anchor="w", padx=16, pady=(14, 0))
        ttk.Label(self, text="Crawl the websites of rows with no email and fill in "
                             "any address found. Standalone — runs independently of "
                             "the main pipeline.", foreground="#555",
                  wraplength=820, justify="left").pack(anchor="w", padx=16, pady=(0, 8))

        if not email_scraper.available():
            ttk.Label(self, text="⚠  email_extractor crawler not found. Set the "
                                 "EMAIL_EXTRACTOR_DIR environment variable to its path.",
                      foreground="#a00", wraplength=820, justify="left").pack(
                anchor="w", padx=16, pady=(0, 6))

        f = ttk.Frame(self)
        f.pack(fill="x", padx=16, pady=4)
        f.columnconfigure(1, weight=1)

        r = 0
        ttk.Label(f, text="Input CSV:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.input_file, width=64).grid(row=r, column=1, sticky="we")
        ttk.Button(f, text="Browse…", command=self._pick_input).grid(row=r, column=2, padx=4)
        r += 1
        ttk.Label(f, text="Output CSV:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.output_file, width=64).grid(row=r, column=1, sticky="we")
        ttk.Button(f, text="Browse…", command=self._pick_output).grid(row=r, column=2, padx=4)
        r += 1
        ttk.Label(f, text="URL column:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.url_col, width=20).grid(row=r, column=1, sticky="w")
        r += 1
        ttk.Label(f, text="Email column:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Entry(f, textvariable=self.email_col, width=20).grid(row=r, column=1, sticky="w")
        r += 1
        ttk.Label(f, text="Parallel workers:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Spinbox(f, from_=1, to=100, increment=1, width=10,
                    textvariable=self.workers).grid(row=r, column=1, sticky="w")
        r += 1
        ttk.Label(f, text="Pages per site:").grid(row=r, column=0, sticky="w", pady=3)
        ttk.Spinbox(f, from_=1, to=200, increment=5, width=10,
                    textvariable=self.pages).grid(row=r, column=1, sticky="w")
        ttk.Label(f, text="(deep engine — 60 crawls many pages per site; lower = faster)",
                  foreground="#777").grid(row=r, column=2, sticky="w", padx=6)
        r += 1
        ttk.Checkbutton(f, text="Only crawl rows with a missing email "
                               "(uncheck to crawl every row)",
                        variable=self.only_missing).grid(row=r, column=1,
                        columnspan=2, sticky="w", pady=(6, 2))
        r += 1
        ttk.Checkbutton(f, text="After crawling, write a final "
                               "'_ready_for_reoon.csv' (role/dupe/syntax checked)",
                        variable=self.prefilter).grid(row=r, column=1,
                        columnspan=2, sticky="w", pady=(0, 2))
        r += 1
        btns = ttk.Frame(f)
        btns.grid(row=r, column=1, columnspan=2, sticky="w", pady=10)
        self.btn_fg = ttk.Button(btns, text="▶  Run here", command=self._run_foreground)
        self.btn_fg.pack(side="left")
        self.btn_bg = ttk.Button(btns, text="🚀  Run in background",
                                 command=self._run_background)
        self.btn_bg.pack(side="left", padx=8)
        self.btn_merge = ttk.Button(btns, text="🔗  Merge extracted → one file",
                                    command=self._merge_extracted)
        self.btn_merge.pack(side="left")

        # ---- background jobs panel --------------------------------------- #
        jobs = ttk.LabelFrame(self, text="Background jobs (keep running if you "
                                         "close this window)")
        jobs.pack(fill="x", padx=16, pady=(6, 4))
        cols = ("file", "state", "progress", "found", "updated")
        self.tree = ttk.Treeview(jobs, columns=cols, show="headings", height=5)
        for c, w, txt in (("file", 300, "Output file"), ("state", 80, "State"),
                          ("progress", 120, "Progress"), ("found", 80, "Found"),
                          ("updated", 90, "Updated")):
            self.tree.heading(c, text=txt)
            self.tree.column(c, width=w, anchor="w")
        self.tree.pack(side="left", fill="x", expand=True, padx=(4, 0), pady=4)
        jb = ttk.Frame(jobs)
        jb.pack(side="right", fill="y", padx=4, pady=4)
        ttk.Button(jb, text="Refresh", command=self._refresh_jobs).pack(fill="x", pady=1)
        ttk.Button(jb, text="Stop", command=self._stop_selected).pack(fill="x", pady=1)
        ttk.Button(jb, text="Open folder", command=self._open_selected).pack(fill="x", pady=1)
        ttk.Button(jb, text="Remove", command=self._remove_selected).pack(fill="x", pady=1)

        # ---- log + progress ---------------------------------------------- #
        bottom = ttk.LabelFrame(self, text="Progress log")
        bottom.pack(fill="both", expand=True, padx=16, pady=(6, 4))
        self.logbox = tk.Text(bottom, height=10, wrap="word", state="disabled",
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

    # --------------------------------------------------------------- pickers
    def _pick_input(self):
        path = filedialog.askopenfilename(
            title="Select input CSV", filetypes=[("CSV files", "*.csv"), ("All", "*.*")])
        if path:
            self.input_file.set(path)
            if not self.output_file.get():
                self.output_file.set(default_output_for(path))

    def _pick_output(self):
        path = filedialog.asksaveasfilename(
            title="Save output CSV", defaultextension=".csv",
            filetypes=[("CSV files", "*.csv")])
        if path:
            self.output_file.set(path)

    # ---------------------------------------------------------- log / queue
    def log(self, msg):
        self.q.put(("log", msg))

    def set_status(self, msg):
        self.q.put(("status", msg))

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
                    self.progress.configure(maximum=max(item[2], 1), value=item[1])
                elif kind == "done":
                    self.busy = False
                    self.btn_fg.configure(state="normal")
                    self.btn_bg.configure(state="normal")
                    self.btn_merge.configure(state="normal")
                    item[1]()
                elif kind == "error":
                    self.busy = False
                    self.btn_fg.configure(state="normal")
                    self.btn_bg.configure(state="normal")
                    self.btn_merge.configure(state="normal")
                    messagebox.showerror("Error", item[1])
                    self.set_status("Error — see log.")
        except queue.Empty:
            pass
        self.after(100, self._poll_queue)

    # ------------------------------------------------------------ validation
    def _validate(self):
        inp = self.input_file.get().strip()
        out = self.output_file.get().strip()
        if not inp or not os.path.isfile(inp):
            messagebox.showwarning("Missing input", "Please choose a valid input CSV.")
            return None
        if not out:
            messagebox.showwarning("Missing output", "Please choose an output CSV path.")
            return None
        if not email_scraper.available():
            messagebox.showerror("Crawler not found",
                                 "email_extractor could not be found. Set the "
                                 "EMAIL_EXTRACTOR_DIR environment variable.")
            return None
        return inp, out

    # --------------------------------------------------------- foreground run
    def _run_foreground(self):
        v = self._validate()
        if not v or self.busy:
            return
        inp, out = v
        self.busy = True
        self.btn_fg.configure(state="disabled")
        self.btn_bg.configure(state="disabled")
        self.set_status("Working…")
        self.log("=" * 60)
        self.log(f"[foreground] {inp} -> {out}")

        kw = dict(url_col=self.url_col.get().strip() or "website",
                  email_col=self.email_col.get().strip() or "emails",
                  workers=max(1, self.workers.get()), pages=max(1, self.pages.get()),
                  only_missing=self.only_missing.get(),
                  prefilter=self.prefilter.get(),
                  reject_roles=core.email_verifier.load_reject_roles(),
                  dedupe=True)

        def cb(st):
            self.q.put(("progress", st.get("done", 0), st.get("total", 1)))
            self.set_status(f"Crawled {st.get('done',0)}/{st.get('total',0)} — "
                            f"{st.get('found',0)} site(s) with emails")

        def wrapped():
            try:
                summary = core.run_extraction(inp, out, progress_cb=cb, **kw)
                self.q.put(("done", lambda: self._fg_done(out, summary)))
            except Exception:
                self.q.put(("error", traceback.format_exc()))

        threading.Thread(target=wrapped, daemon=True).start()

    def _fg_done(self, out, summary):
        self.set_status(f"Complete — {summary.get('found',0)}/{summary.get('total',0)} "
                        f"sites, {summary.get('emails_added',0)} emails, "
                        f"{summary.get('still_empty',0)} empty.")
        self.log(f"Saved -> {out}")
        self._refresh_jobs()
        extra = ""
        if "extracted_ready" in summary:
            extra = (f"Ready for Reoon : {summary.get('extracted_ready',0)}\n"
                     f"Filtered out    : {summary.get('extracted_filtered',0)}\n"
                     f"   (in <name>_ready_for_reoon.csv)\n\n")
        if messagebox.askyesno("Done", "Extraction complete.\n\n"
                               f"Sites crawled : {summary.get('total',0)}\n"
                               f"With emails    : {summary.get('found',0)}\n"
                               f"Email rows     : {summary.get('emails_added',0)}\n"
                               f"Still empty     : {summary.get('still_empty',0)}\n\n"
                               + extra +
                               "Open the output folder?"):
            os.startfile(os.path.dirname(os.path.abspath(out)))

    # --------------------------------------------------------- background run
    def _run_background(self):
        v = self._validate()
        if not v:
            return
        inp, out = v
        if not os.path.isfile(WORKER_SCRIPT):
            messagebox.showerror("Not found", f"Worker not found:\n{WORKER_SCRIPT}")
            return

        # resume vs overwrite if a status file already exists for this output
        if core.read_status(out) is not None:
            if not messagebox.askyesno(
                    "Resume?", "A previous job for this output exists.\n\n"
                    "Yes = resume (skip already-crawled sites)\n"
                    "No  = start over (overwrite)"):
                extra = ["--no-resume"]
            else:
                extra = []
        else:
            extra = []

        exe = sys.executable
        pyw = os.path.join(os.path.dirname(exe), "pythonw.exe")
        if os.path.isfile(pyw):
            exe = pyw
        cmd = [exe, WORKER_SCRIPT, inp, out,
               "--url-col", self.url_col.get().strip() or "website",
               "--email-col", self.email_col.get().strip() or "emails",
               "--workers", str(max(1, self.workers.get())),
               "--pages", str(max(1, self.pages.get()))]
        if not self.only_missing.get():
            cmd.append("--all")
        if not self.prefilter.get():
            cmd.append("--no-prefilter")
        cmd += extra

        flags = 0
        if os.name == "nt":
            flags = 0x00000008 | 0x00000200  # DETACHED_PROCESS | NEW_PROCESS_GROUP
        try:
            subprocess.Popen(cmd, cwd=_THIS_DIR, close_fds=True, creationflags=flags)
        except Exception as e:
            messagebox.showerror("Launch failed", str(e))
            return

        self._register_job(inp, out)
        self.log(f"[background] launched -> {out}")
        self.set_status("Background job launched. You can close this window; it "
                        "keeps running and will notify you when done.")
        self._refresh_jobs()

    # ------------------------------------------------------------- merge all
    def _merge_extracted(self):
        """Combine all extracted-email CSVs in a folder into ONE final file,
        re-running validation + duplicate filters across everything."""
        if self.busy:
            return
        start = (os.path.dirname(self.output_file.get().strip())
                 or os.path.dirname(self.input_file.get().strip()) or _THIS_DIR)
        folder = filedialog.askdirectory(
            title="Select the 06_Extracted_Emails folder "
                  "(or any folder of extracted CSVs)", initialdir=start)
        if not folder:
            return
        root = (os.path.dirname(folder)
                if os.path.basename(folder) == EXTRACT_DIR_NAME else folder)
        out = filedialog.asksaveasfilename(
            title="Save merged validated file", initialdir=root,
            initialfile="All_Extracted_Ready_For_Reoon.csv",
            defaultextension=".csv", filetypes=[("CSV files", "*.csv")])
        if not out:
            return

        self.busy = True
        for b in (self.btn_fg, self.btn_bg, self.btn_merge):
            b.configure(state="disabled")
        self.set_status("Merging extracted files…")
        self.log("=" * 60)
        self.log(f"[merge] {folder} -> {out}")
        rr = core.email_verifier.load_reject_roles()

        def wrapped():
            try:
                summary = core.merge_extracted(folder, out, reject_roles=rr,
                                               dedupe=True, log=self.log)
                self.q.put(("done", lambda: self._merge_done(summary)))
            except Exception:
                self.q.put(("error", traceback.format_exc()))

        threading.Thread(target=wrapped, daemon=True).start()

    def _merge_done(self, s):
        self.set_status(f"Merged {s['files']} file(s) → {s['ready']} unique valid "
                        f"emails ({s['filtered']} filtered).")
        self._refresh_jobs()
        if messagebox.askyesno("Merged", "Merge complete.\n\n"
                               f"Files merged   : {s['files']}\n"
                               f"Rows read       : {s['total_rows']}\n"
                               f"Unique & valid  : {s['ready']}\n"
                               f"Filtered out    : {s['filtered']}\n\n"
                               f"Saved: {os.path.basename(s['out_path'])}\n\n"
                               "Open the folder?"):
            os.startfile(os.path.dirname(os.path.abspath(s['out_path'])))

    # ------------------------------------------------------------- jobs store
    def _load_registry(self):
        try:
            with open(REGISTRY_FILE, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return []

    def _save_registry(self, jobs):
        try:
            with open(REGISTRY_FILE, "w", encoding="utf-8") as f:
                json.dump(jobs, f, indent=2)
        except Exception:
            pass

    def _register_job(self, inp, out):
        jobs = self._load_registry()
        jobs = [j for j in jobs if j.get("output") != out]  # de-dupe
        jobs.append({"input": inp, "output": out, "started": time.time()})
        self._save_registry(jobs)

    def _selected_output(self):
        sel = self.tree.selection()
        return sel[0] if sel else None

    def _stop_selected(self):
        out = self._selected_output()
        if not out:
            return
        try:
            open(core.stop_path(out), "w").close()
            self.set_status(f"Stop requested for {os.path.basename(out)} "
                            "(finishes the site in flight).")
        except Exception as e:
            messagebox.showerror("Stop failed", str(e))

    def _open_selected(self):
        out = self._selected_output()
        if out:
            folder = os.path.dirname(os.path.abspath(out))
            if os.path.isdir(folder):
                os.startfile(folder)

    def _remove_selected(self):
        out = self._selected_output()
        if not out:
            return
        st = core.read_status(out)
        if st and st.get("state") == "running":
            if not messagebox.askyesno("Still running",
                                       "This job looks like it is still running. "
                                       "Remove it from the list anyway?"):
                return
        jobs = [j for j in self._load_registry() if j.get("output") != out]
        self._save_registry(jobs)
        self._refresh_jobs()

    def _refresh_jobs(self):
        self.tree.delete(*self.tree.get_children())
        for j in self._load_registry():
            out = j.get("output", "")
            st = core.read_status(out) or {}
            state = st.get("state", "—")
            total = st.get("total", 0)
            done = st.get("done", 0)
            found = st.get("found", "")
            upd = st.get("updated_at")
            upd_txt = time.strftime("%H:%M:%S", time.localtime(upd)) if upd else ""
            prog = f"{done}/{total}" if total else ""
            self.tree.insert("", "end", iid=out,
                             values=(os.path.basename(out), state, prog, found, upd_txt))
        # auto-refresh while the window is open
        self.after(2500, self._refresh_jobs)


if __name__ == "__main__":
    ExtractorApp().mainloop()
