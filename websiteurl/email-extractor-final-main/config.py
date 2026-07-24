"""
config.py
Configuration file for Email Discovery Engine
"""

import os
import sys

# ==========================================================
# INPUT / OUTPUT
# ==========================================================

INPUT_FOLDER = "input"

if len(sys.argv) > 1:
    INPUT_FILE = os.path.join(INPUT_FOLDER, sys.argv[1])
else:
    INPUT_FILE = os.path.join(INPUT_FOLDER, "websites.xlsx")

# Import-safe: existence is validated by the standalone processor at run time,
# NOT at import — so this config can be imported as a library (by the verifier
# project's email_scraper adapter) without requiring an input file.

OUTPUT_FOLDER = "output"
LOG_FOLDER = "logs"

os.makedirs(OUTPUT_FOLDER, exist_ok=True)
os.makedirs(LOG_FOLDER, exist_ok=True)

# =====================================
# Pipeline
# =====================================

RESULT_BATCH_SIZE = 100

# ==========================================================
# OUTPUT FILES
# ==========================================================

NO_EMAIL_FILE = os.path.join(OUTPUT_FOLDER, "no_email_websites.xlsx")
DISCOVERED_EMAIL_FILE = os.path.join(OUTPUT_FOLDER, "discovered_emails.xlsx")
FAILED_WEBSITES_FILE = os.path.join(OUTPUT_FOLDER, "failed_websites.xlsx")
LOG_FILE = os.path.join(LOG_FOLDER, "email_discovery.log")

# ==========================================================
# EXCEL COLUMN NAMES
# ==========================================================

DOMAIN_COLUMN = "domain"
URL_COLUMN = "domain_url"
EMAIL_COLUMN = "emails"

# ==========================================================
# WEBSITE SETTINGS
# ==========================================================

CONNECT_TIMEOUT = 2
REQUEST_TIMEOUT = 6
MAX_REDIRECTS = 5
MAX_RETRIES = 1
MAX_WORKERS = 20

# ==========================================================
# CRAWLER SETTINGS
# ==========================================================

CRAWL_DEPTH = 3  # Increased from 2 - crawl deeper
MAX_PAGES = 60  # Increased from 40 - crawl more pages per site
EXTRACT_TIMEOUT = 20
CRAWLER_PAGE_WORKERS = 5  # Increased from 3 - more concurrent downloads
BLOCKED_PAGE_STOP_THRESHOLD = 12  # No longer used with new logic

# ==========================================================
# IMPORTANT PAGES
# ==========================================================

IMPORTANT_PAGES = [
    "", "contact", "contact-us", "about", "about-us", "team",
    "staff", "leadership", "support", "careers", "privacy",
    "terms", "legal", "imprint"
]

# ==========================================================
# USER AGENT
# ==========================================================

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/137.0.0.0 Safari/537.36"
    ),
    "Accept": (
        "text/html,application/xhtml+xml,application/xml;q=0.9,"
        "text/plain;q=0.8,*/*;q=0.7"
    ),
    "Accept-Language": "en-US,en;q=0.9",
    "Cache-Control": "no-cache",
    "Pragma": "no-cache",
}

# ==========================================================
# EMAIL REGEX
# ==========================================================

EMAIL_REGEX = (
    r"[A-Za-z0-9._%+-]+@"
    r"[A-Za-z0-9.-]+\."
    r"[A-Za-z]{2,}"
)
