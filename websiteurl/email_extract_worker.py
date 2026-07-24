#!/usr/bin/env python3
"""
Headless email-extraction worker — no GUI.

This is what runs "in the background". The GUI (or you) launches it detached so
it keeps going even if the launching window is closed:

    pythonw email_extract_worker.py input.csv output.csv --workers 20 --pages 5

It writes results incrementally and maintains <output>.status.json the whole
time (see email_extract_core). When finished it drops <output>.DONE.txt and, on
Windows, beeps + shows a small "done" popup (suppress with --no-popup).

Stop a running job by creating the file <output>.STOP (the GUI's Stop button
does exactly this); the worker finishes the site in flight and exits cleanly.
"""

from __future__ import annotations

import argparse
import os
import sys
import traceback

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import email_extract_core as core


def notify_done(title: str, message: str) -> None:
    """Best-effort desktop notification (Windows). Never raises."""
    try:
        import winsound
        winsound.MessageBeep(winsound.MB_ICONASTERISK)
    except Exception:
        pass
    try:
        import ctypes
        # MB_ICONINFORMATION | MB_SYSTEMMODAL -> comes to the foreground
        ctypes.windll.user32.MessageBoxW(0, message, title, 0x40 | 0x1000)
    except Exception:
        pass


def main() -> int:
    p = argparse.ArgumentParser(description="Headless email-extraction worker.")
    p.add_argument("input", help="Input CSV.")
    p.add_argument("output", help="Output CSV (status/checkpoint sit beside it).")
    p.add_argument("--url-col", default="website")
    p.add_argument("--email-col", default="emails")
    p.add_argument("--workers", type=int, default=20)
    p.add_argument("--pages", type=int, default=60)
    p.add_argument("--all", dest="only_missing", action="store_false",
                   help="Crawl every row, not just rows with a missing email.")
    p.add_argument("--no-resume", dest="resume", action="store_false",
                   help="Start fresh instead of resuming from a checkpoint.")
    p.add_argument("--no-popup", dest="popup", action="store_false",
                   help="Do not show the completion popup / beep.")
    p.add_argument("--no-prefilter", dest="prefilter", action="store_false",
                   help="Do NOT re-check found emails into 07_Extracted_Ready_For_Reoon.")
    p.add_argument("--keep-roles", dest="reject_roles", action="store_false",
                   help="Keep role addresses (noreply@, …) when pre-filtering.")
    p.add_argument("--no-dedupe", dest="dedupe", action="store_false",
                   help="Keep duplicate emails when pre-filtering.")
    args = p.parse_args()

    # The deep engine prints verbosely per page/thread. This worker runs detached
    # (no console), so silence stdout to avoid overhead; errors still go to the
    # status.json. Keep stderr for genuine crashes.
    try:
        sys.stdout = open(os.devnull, "w", encoding="utf-8")
    except Exception:
        pass

    reject_roles = (core.email_verifier.load_reject_roles()
                    if args.reject_roles else None)

    if not core.email_scraper.available():
        core._write_json_atomic(core.status_path(args.output), {
            "state": "error", "error": "email_extractor crawler not found",
            "input": args.input, "output": args.output})
        if args.popup:
            notify_done("Email Extractor — error",
                        "The email_extractor crawler could not be found.\n"
                        "Set the EMAIL_EXTRACTOR_DIR environment variable.")
        return 2

    try:
        summary = core.run_extraction(
            args.input, args.output,
            url_col=args.url_col, email_col=args.email_col,
            workers=args.workers, pages=args.pages,
            only_missing=args.only_missing, resume=args.resume,
            prefilter=args.prefilter, reject_roles=reject_roles,
            dedupe=args.dedupe)
    except Exception:
        err = traceback.format_exc()
        try:
            core._write_json_atomic(core.status_path(args.output), {
                "state": "error", "error": err,
                "input": args.input, "output": args.output})
        except Exception:
            pass
        if args.popup:
            notify_done("Email Extractor — error",
                        f"Extraction failed for:\n{args.input}\n\n"
                        f"{err.splitlines()[-1] if err else ''}")
        return 1

    if args.popup:
        if summary.get("state") == "stopped":
            notify_done("Email Extractor — stopped",
                        f"Stopped: {os.path.basename(args.output)}\n"
                        f"{summary.get('done', 0)}/{summary.get('total', 0)} "
                        f"sites done before stop.")
        else:
            extra = ""
            if "extracted_ready" in summary:
                extra = (f"\nReady for Reoon : {summary.get('extracted_ready', 0)}"
                         f"\nFiltered out    : {summary.get('extracted_filtered', 0)}")
            notify_done("Email Extractor — done",
                        f"Finished: {os.path.basename(args.output)}\n\n"
                        f"Sites crawled : {summary.get('total', 0)}\n"
                        f"With emails    : {summary.get('found', 0)}\n"
                        f"Email rows     : {summary.get('emails_added', 0)}\n"
                        f"Still empty     : {summary.get('still_empty', 0)}"
                        + extra)
    return 0


if __name__ == "__main__":
    sys.exit(main())
