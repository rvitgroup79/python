#!/usr/bin/env python3
"""
Shared email-extraction core used by BOTH the GUI (foreground) and the headless
background worker. Keeping the logic here means the two run modes behave
identically.

What it does, given an input CSV:
  * finds the URL and email columns,
  * for every row with a blank email (or every row, if only_missing=False),
    crawls the website (via email_scraper) to find an address,
  * fills found emails in (multi-email -> one row each); pass-through rows keep
    their email untouched.

Built for LONG runs:
  * Incremental output — each site's result is appended to the output CSV and
    flushed immediately, so a crash/close never loses completed work.
  * Resume — a `<output>.checkpoint` file lists already-crawled URLs; re-running
    with resume=True skips them and appends only the rest.
  * Status — `<output>.status.json` is rewritten atomically as it goes
    ({state, total, done, found, ...}) so any watcher (the GUI, or you) can see
    progress even if the launching window was closed.
"""

from __future__ import annotations

import csv
import glob
import json
import os
import time
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor, as_completed

import email_scraper
import email_verifier

URL_CANDIDATES = ("website", "domain", "url", "domain_url")

# After crawling, the found emails are re-checked (syntax/disposable/role/dupe)
# and the good ones written to ONE final file next to the extracted output:
#   <name>_ready_for_reoon.csv
# Filtered emails (role/dupe/junk) are counted but NOT written (keeps it tidy).

def prefilter_found(output_path, *, reject_roles=None, dedupe=True,
                    records_per_file=25000, log=print):
    """Re-check the emails in an extracted CSV; write the good ones to ONE final
    file <name>_ready_for_reoon.csv beside it. Returns counts."""
    base = output_path[:-4] if output_path.lower().endswith(".csv") else output_path
    if base.endswith("_extracted"):
        base = base[:-len("_extracted")]
    ready_path = base + "_ready_for_reoon.csv"

    with open(output_path, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        rows = list(reader)
        fieldnames = list(reader.fieldnames or [])
    ecol = email_verifier.pick_email_column(fieldnames) or "emails"
    out_fields = list(fieldnames)
    for extra in ("vr_status", "vr_role", "vr_disposable"):
        if extra not in out_fields:
            out_fields.append(extra)

    disposable = set(email_verifier.DISPOSABLE_DOMAINS)
    seen = set()
    n_ready = n_filtered = 0
    reasons = defaultdict(int)
    os.makedirs(os.path.dirname(os.path.abspath(ready_path)) or ".", exist_ok=True)

    with open(ready_path, "w", newline="", encoding="utf-8") as rf:
        w = csv.DictWriter(rf, fieldnames=out_fields, extrasaction="ignore")
        w.writeheader()
        for row in rows:
            for em in email_verifier.extract_emails(row.get(ecol, "")):
                res = email_verifier.check(em, disposable, reject_roles)
                if dedupe and res.bucket == "clean":
                    if res.canonical in seen:
                        res.bucket, res.status = "rejected", "duplicate"
                    else:
                        seen.add(res.canonical)
                if res.bucket == "clean":
                    w.writerow({**row, ecol: res.email, "vr_status": res.status,
                                "vr_role": "yes" if res.is_role else "",
                                "vr_disposable": "yes" if res.is_disposable else ""})
                    n_ready += 1
                else:
                    n_filtered += 1
                    reasons[res.status] += 1
    log(f"Pre-filter: {n_ready} ready for Reoon, {n_filtered} filtered "
        f"-> {ready_path}")
    return {"extracted_ready": n_ready, "extracted_filtered": n_filtered,
            "reasons": dict(reasons), "ready_path": ready_path}


def merge_extracted(folder, out_path, *, reject_roles=None, dedupe=True,
                    log=print):
    """Merge every extracted-email CSV in `folder` into ONE file, re-running
    validation (syntax/disposable/role) and GLOBAL dedupe across all files.

    Prefers `*_ready_for_reoon.csv`; if none, falls back to `*_extracted.csv`.
    Columns are unioned across files. Returns a counts dict."""
    files = sorted(glob.glob(os.path.join(folder, "*_ready_for_reoon.csv")))
    source = "ready_for_reoon"
    if not files:
        files = sorted(glob.glob(os.path.join(folder, "*_extracted.csv")))
        source = "extracted"
    if not files:
        raise FileNotFoundError(
            f"No extracted CSVs (*_ready_for_reoon.csv / *_extracted.csv) in {folder}")

    # read all rows; union column order across files
    all_rows, field_order, seen_fields = [], [], set()
    for fp in files:
        with open(fp, newline="", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for c in (reader.fieldnames or []):
                if c not in seen_fields:
                    seen_fields.add(c)
                    field_order.append(c)
            all_rows.extend(reader)

    ecol = email_verifier.pick_email_column(field_order) or "emails"
    out_fields = list(field_order)
    for extra in ("vr_status", "vr_role", "vr_disposable"):
        if extra not in out_fields:
            out_fields.append(extra)

    disposable = set(email_verifier.DISPOSABLE_DOMAINS)
    seen = set()
    n_ready = n_filtered = 0
    reasons = defaultdict(int)
    os.makedirs(os.path.dirname(os.path.abspath(out_path)) or ".", exist_ok=True)

    with open(out_path, "w", newline="", encoding="utf-8") as of:
        w = csv.DictWriter(of, fieldnames=out_fields, extrasaction="ignore")
        w.writeheader()
        for row in all_rows:
            for em in email_verifier.extract_emails(row.get(ecol, "")):
                res = email_verifier.check(em, disposable, reject_roles)
                if dedupe and res.bucket == "clean":
                    if res.canonical in seen:
                        res.bucket, res.status = "rejected", "duplicate"
                    else:
                        seen.add(res.canonical)
                if res.bucket == "clean":
                    w.writerow({**row, ecol: res.email, "vr_status": res.status,
                                "vr_role": "yes" if res.is_role else "",
                                "vr_disposable": "yes" if res.is_disposable else ""})
                    n_ready += 1
                else:
                    n_filtered += 1
                    reasons[res.status] += 1

    log(f"Merged {len(files)} file(s) [{source}] -> {n_ready} unique valid "
        f"emails, {n_filtered} filtered -> {out_path}")
    return {"files": len(files), "source": source, "total_rows": len(all_rows),
            "ready": n_ready, "filtered": n_filtered, "reasons": dict(reasons),
            "out_path": out_path}


# --------------------------------------------------------------------------- #
# Sidecar file paths
# --------------------------------------------------------------------------- #

def status_path(output_path: str) -> str:
    return output_path + ".status.json"


def checkpoint_path(output_path: str) -> str:
    return output_path + ".checkpoint"


def stop_path(output_path: str) -> str:
    return output_path + ".STOP"


def done_path(output_path: str) -> str:
    return output_path + ".DONE.txt"


# --------------------------------------------------------------------------- #
# Helpers
# --------------------------------------------------------------------------- #

def pick_url_column(fieldnames, preferred):
    lower = {c.lower(): c for c in fieldnames if c}
    if preferred and preferred.lower() in lower:
        return lower[preferred.lower()]
    for cand in URL_CANDIDATES:
        if cand in lower:
            return lower[cand]
    return preferred


def _url_key(u) -> str:
    return str(u or "").strip().lower()


def _write_json_atomic(path, data):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f)
    os.replace(tmp, path)


def read_status(output_path: str):
    """Return the status dict for a job, or None if not present/unreadable."""
    try:
        with open(status_path(output_path), encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return None


def _load_checkpoint(output_path: str) -> set:
    p = checkpoint_path(output_path)
    if not os.path.exists(p):
        return set()
    try:
        with open(p, encoding="utf-8") as f:
            return {line.strip() for line in f if line.strip()}
    except Exception:
        return set()


# --------------------------------------------------------------------------- #
# Main entry point
# --------------------------------------------------------------------------- #

def run_extraction(input_path, output_path, *, url_col="website",
                   email_col="emails", workers=20, pages=5, only_missing=True,
                   resume=True, progress_cb=None, should_stop=None,
                   prefilter=False, reject_roles=None, dedupe=True):
    """Crawl + fill emails. Returns a summary dict.

    progress_cb(status_dict) — optional, called periodically (for the GUI).
    should_stop() -> bool    — optional, checked between sites for a clean stop.
    prefilter                — if True, after a full crawl the found emails are
                               re-checked and the good ones written to a separate
                               07_Extracted_Ready_For_Reoon folder (not merged).
    """
    started = time.time()
    os.makedirs(os.path.dirname(os.path.abspath(output_path)) or ".", exist_ok=True)

    def emit(state, done, total, found, added, empty):
        data = {
            "state": state, "input": input_path, "output": output_path,
            "total": total, "done": done, "found": found,
            "emails_added": added, "still_empty": empty,
            "pid": os.getpid(), "started_at": started, "updated_at": time.time(),
        }
        _write_json_atomic(status_path(output_path), data)
        if progress_cb:
            try:
                progress_cb(data)
            except Exception:
                pass
        return data

    # ---- read input ------------------------------------------------------ #
    with open(input_path, newline="", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        rows = list(reader)
        fieldnames = list(reader.fieldnames or [])

    ucol = pick_url_column(fieldnames, url_col)
    ecol = email_verifier.pick_email_column(fieldnames) or email_col
    if ecol not in fieldnames:
        fieldnames = fieldnames + [ecol]
    out_fields = fieldnames + (["scrape_status"]
                               if "scrape_status" not in fieldnames else [])

    def is_blank(r):
        return str(r.get(ecol, "") or "").strip() == ""

    # ---- group rows by the URL we'll crawl ------------------------------- #
    key_to_url, key_to_rows = {}, defaultdict(list)
    crawl_keys_order, pass_rows = [], []
    for r in rows:
        u = str(r.get(ucol, "") or "").strip()
        crawl_it = (is_blank(r) if only_missing else True) and bool(u)
        if crawl_it:
            k = _url_key(u)
            if k not in key_to_url:
                key_to_url[k] = u
                crawl_keys_order.append(k)
            key_to_rows[k].append(r)
        else:
            pass_rows.append(r)

    total = len(crawl_keys_order)

    # ---- resume bookkeeping ---------------------------------------------- #
    done_keys = _load_checkpoint(output_path) if resume else set()
    fresh_output = (not resume) or (not os.path.exists(output_path))
    if not resume:
        for p in (checkpoint_path(output_path), done_path(output_path)):
            try:
                os.remove(p)
            except OSError:
                pass
        done_keys = set()

    remaining = [k for k in crawl_keys_order if k not in done_keys]

    # counters (best-effort; on resume we can't recover prior found/added)
    found = added = empty = 0
    done = len(done_keys)

    out_mode = "w" if fresh_output else "a"
    ckpt = open(checkpoint_path(output_path), "a", encoding="utf-8")

    stopped = False
    with open(output_path, out_mode, newline="", encoding="utf-8") as out_f:
        writer = csv.DictWriter(out_f, fieldnames=out_fields,
                                extrasaction="ignore")
        if fresh_output:
            writer.writeheader()
            # pass-through rows (had an email, or excluded) written up front
            for r in pass_rows:
                nr = dict(r)
                nr["scrape_status"] = "" if is_blank(r) else "had_email"
                writer.writerow(nr)
            out_f.flush()

        emit("running", done, total, found, added, empty)

        if remaining:
            with ThreadPoolExecutor(max_workers=max(1, workers)) as ex:
                futs = {ex.submit(email_scraper.scrape_one, key_to_url[k], pages): k
                        for k in remaining}
                try:
                    for fut in as_completed(futs):
                        if should_stop and should_stop():
                            stopped = True
                            break
                        if os.path.exists(stop_path(output_path)):
                            stopped = True
                            break
                        k = futs[fut]
                        try:
                            _status, emails = fut.result()
                        except Exception:
                            emails = []
                        for r in key_to_rows[k]:
                            if emails:
                                for em in emails:
                                    nr = dict(r)
                                    nr[ecol] = em
                                    nr["scrape_status"] = "found"
                                    writer.writerow(nr)
                                    added += 1
                            else:
                                nr = dict(r)
                                nr["scrape_status"] = "not_found"
                                writer.writerow(nr)
                                empty += 1
                        if emails:
                            found += 1
                        out_f.flush()
                        ckpt.write(k + "\n")
                        ckpt.flush()
                        done += 1
                        if done % 10 == 0 or done == total:
                            emit("running", done, total, found, added, empty)
                finally:
                    # cancel any not-yet-started crawls on stop
                    for fut in futs:
                        fut.cancel()

    ckpt.close()

    state = "stopped" if stopped else "done"
    summary = emit(state, done, total, found, added, empty)

    # After a COMPLETE crawl, re-check found emails into a separate ready folder.
    pf = None
    if state == "done" and prefilter:
        try:
            pf = prefilter_found(output_path, reject_roles=reject_roles,
                                 dedupe=dedupe)
            summary["extracted_ready"] = pf["extracted_ready"]
            summary["extracted_filtered"] = pf["extracted_filtered"]
            _write_json_atomic(status_path(output_path), summary)
        except Exception as e:
            if progress_cb:
                try:
                    progress_cb({"state": "prefilter_error", "error": str(e)})
                except Exception:
                    pass

    if state == "done":
        try:
            with open(done_path(output_path), "w", encoding="utf-8") as f:
                f.write(f"Email extraction complete.\n"
                        f"Input : {input_path}\n"
                        f"Output: {output_path}\n"
                        f"Sites crawled : {total}\n"
                        f"With emails    : {found}\n"
                        f"Email rows     : {added}\n"
                        f"Still empty     : {empty}\n")
                if pf is not None:
                    f.write(f"\nPre-filter of found emails:\n"
                            f"Ready for Reoon : {pf['extracted_ready']}\n"
                            f"Filtered out    : {pf['extracted_filtered']}\n"
                            f"Ready file      : {pf['ready_path']}\n")
        except Exception:
            pass
        # clean up sidecars we no longer need (keeps the folder tidy)
        for p in (stop_path(output_path), checkpoint_path(output_path)):
            try:
                os.remove(p)
            except OSError:
                pass

    return summary
