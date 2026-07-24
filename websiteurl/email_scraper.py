#!/usr/bin/env python3
"""
Adapter that lets the verifier GUI reuse the crawler in ../email_extractor to
find emails for records that have none.

We bypass that project's Excel/CLI plumbing (processor.py, pipeline.py,
result_writer.py) and drive its Worker directly:

    Worker().process(url)  ->  WebsiteTask(.emails, .status)

Shallow crawl: we cap pages (config.MAX_PAGES) so each site costs roughly the
homepage + the top contact/about pages. The crawler already visits the homepage
first, prioritises contact/about/team links, and stops the moment it finds an
email — so a small page cap is enough to catch most findable addresses cheaply.

Nothing here imports the heavy crawler at module load; the Worker is built lazily
on first use so this module is safe to import even if email_extractor is absent.
"""

from __future__ import annotations

import os
import sys
import threading
import warnings

# The deep engine crawls sitemap.xml/robots.txt and parses them with lxml, which
# triggers noisy bs4 warnings. Silence them so logs/console stay readable.
try:
    from bs4 import XMLParsedAsHTMLWarning
    warnings.filterwarnings("ignore", category=XMLParsedAsHTMLWarning)
except Exception:
    pass

# Locate the email-extraction engine. Default = the deep engine bundled inside
# this project (email-extractor-final-main). Override with EMAIL_EXTRACTOR_DIR.
_THIS_DIR = os.path.dirname(os.path.abspath(__file__))
EMAIL_EXTRACTOR_DIR = os.environ.get(
    "EMAIL_EXTRACTOR_DIR",
    os.path.join(_THIS_DIR, "email-extractor-final-main"),
)

_worker = None
_worker_pages = None
_lock = threading.Lock()


def available() -> bool:
    """True if the email-extraction engine can be found on disk."""
    return os.path.isdir(EMAIL_EXTRACTOR_DIR) and os.path.isfile(
        os.path.join(EMAIL_EXTRACTOR_DIR, "config.py"))


def _ensure_worker(max_pages: int):
    """Lazily import the deep crawler and build one shared Worker.

    The engine's crawler.py binds MAX_PAGES from config at import time, so we
    set it on both `config` and the already-imported `crawler.crawler` module.
    crawl() reads the module global at call time, so patching it also updates
    the page cap on later calls without rebuilding the Worker.
    """
    global _worker, _worker_pages
    with _lock:
        if not available():
            raise FileNotFoundError(
                f"Email-extraction engine not found at {EMAIL_EXTRACTOR_DIR}. "
                f"Set the EMAIL_EXTRACTOR_DIR environment variable to its path.")
        if EMAIL_EXTRACTOR_DIR not in sys.path:
            sys.path.insert(0, EMAIL_EXTRACTOR_DIR)

        import config                       # import-safe (no file needed)
        config.MAX_PAGES = int(max_pages)
        try:
            import crawler.crawler as _cc    # patch the page cap actually used
            _cc.MAX_PAGES = int(max_pages)
        except Exception:
            pass

        if _worker is None:
            from engine.worker import Worker
            _worker = Worker()
        _worker_pages = int(max_pages)
        return _worker


def normalize_url(url) -> str | None:
    """Bare domains -> https://… ; strip stray leading slashes. None if empty."""
    u = str(url or "").strip()
    if not u:
        return None
    if not u.lower().startswith(("http://", "https://")):
        u = "https://" + u.lstrip("/")
    return u


def scrape_one(url, max_pages: int = 60):
    """Deep-crawl one site for emails (up to `max_pages` pages).

    Returns (status, [emails]) where status is the crawler's task status
    (EMAIL_FOUND / NO_EMAIL_FOUND / CONTACT_FORM_ONLY / DEAD_SITE / ...), or an
    error marker. Emails are lowercased and sorted; [] if none were found.
    """
    norm = normalize_url(url)
    if not norm:
        return "EMPTY_URL", []
    try:
        worker = _ensure_worker(max_pages)
        task = worker.process(norm)
    except Exception as e:  # never let one bad site kill the batch
        return f"ERROR:{type(e).__name__}", []
    return task.status, sorted(task.emails)


if __name__ == "__main__":
    # Quick manual test:  python email_scraper.py example.com [more.com ...]
    for arg in (sys.argv[1:] or ["example.com"]):
        st, ems = scrape_one(arg, max_pages=60)
        print(f"{arg:40}  {st:18}  {ems}")
