import pandas as pd
import requests
from concurrent.futures import ThreadPoolExecutor, as_completed
import csv
import os
import re
import time
import urllib3
import socket
from bs4 import BeautifulSoup

# Pull real email addresses out of a messy cell, ignoring junk prefixes/suffixes
# and any separator (":", ",", ";", whitespace). Handles e.g.
#   "+info@x.com:info@x.com"  ->  ['info@x.com', 'info@x.com']
#   "?sales@x.com"            ->  ['sales@x.com']
EMAIL_FINDER = re.compile(
    r"[A-Za-z0-9._%+\-]+@[A-Za-z0-9](?:[A-Za-z0-9\-]*[A-Za-z0-9])?"
    r"(?:\.[A-Za-z0-9](?:[A-Za-z0-9\-]*[A-Za-z0-9])?)+"
)

urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)

# ---------------------------------------------------------------------------
# CONFIGURATION — change these if needed
# ---------------------------------------------------------------------------

INPUT_FILE   = 'india_shopify_stores.csv'
# Store output OFF the project folder (hundreds of files) — change as needed.
OUTPUT_DIR   = r'C:\VerificationOutput\websitechk_standalone'
URL_COLUMN   = 'domain'      # name of the URL column in the ORIGINAL input CSV
EMAIL_COLUMN = 'emails'

# The input URL column ('domain') is renamed to this in the cleaned output and
# ALL derived files. We rename to 'website' so it does NOT collide with the
# 'domain' column Reoon adds (Reoon derives its own 'domain' from the email).
RENAME_URL_TO = 'website'

# KEEP_COLUMNS controls which columns are carried through the pipeline.
#   * EMPTY LIST []  -> keep EVERY original column, first step to last (default).
#   * A list of names -> keep ONLY those (in that order); the rest are dropped.
# We keep all columns by default so nothing from the source CSV is lost.
# To go back to the old trimmed set, restore the list shown below.
KEEP_COLUMNS = []   # keep all columns

# Old trimmed whitelist (kept for reference — set KEEP_COLUMNS to this to restore):
#   ['website', 'emails', 'categories', 'city', 'state', 'company_location',
#    'created', 'description', 'title', 'estimated_monthly_sales',
#    'instagram_url', 'linkedin_url', 'whatsapp']

CHUNK_SIZE       = 1000
MAX_WORKERS      = 20
BATCH_SIZE       = 500
RECORDS_PER_FILE = 25000

# Set to True to print which phrase triggered a "Dead" classification (useful for debugging)
DEBUG_DEAD_PHRASES = False

# ---------------------------------------------------------------------------
# STATUS CODES
# ---------------------------------------------------------------------------

ACTIVE_CODES = {
    200, 201, 301, 302, 303, 307, 308,
    401, 403, 405, 406, 429, 500, 503,
}

DEAD_CODES = {
    404, 410, 451,
}

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

# ---------------------------------------------------------------------------
# DEAD CONTENT PHRASES
# ---------------------------------------------------------------------------
# IMPORTANT: Only include phrases that are UNAMBIGUOUS indicators of a dead store.
# Avoid generic terms like "cloudflare", "access denied", "page not found",
# "under construction", "403 forbidden" — these appear on many active sites
# (in scripts, meta tags, footers, error-handler code, etc.)

DEAD_CONTENT_PHRASES = [
    # Shopify-specific dead store messages
    "this store is unavailable",
    "this store does not exist",
    "sorry, this shop is currently unavailable",
    "this shop is currently unavailable",
    "this store is not available",
    "store is currently unavailable",
    "this shop is password protected",
    "this shop has closed",
    "shop has been closed",
    "this store has been deactivated",

    # Account/domain issues
    "account has been suspended",
    "sorry, this page is no longer available",

    # Parked / expired domains (specific phrasing only)
    "this domain is for sale",
    "this domain has expired",
    "buy this domain",
    "domain is parked",

    # Coming soon (specific phrasing only — avoid bare "coming soon" which appears on many sites)
    "website coming soon",
    "no website is configured at this address",
]

# ---------------------------------------------------------------------------
# STEP 1: Pre-process CSV
# ---------------------------------------------------------------------------

_DOT_INSENSITIVE = {"gmail.com", "googlemail.com"}

# Stats from the most recent expand_emails() call — read by the GUI to build the
# Summary_Report. Populated at the end of expand_emails; standalone runs ignore it.
LAST_RUN_STATS = {}


def _normalize_url(u):
    """Dedupe key for a website: drop scheme / www / trailing slash, lowercase."""
    u = str(u or "").strip().lower()
    u = u.replace("https://", "").replace("http://", "")
    if u.startswith("www."):
        u = u[4:]
    return u.rstrip("/")


def _canonical_email(e):
    """Dedupe key for an email: lowercase + collapse Gmail dot/+tag aliases.
    (Only used for matching duplicates — the real address is kept in the file.)"""
    e = str(e or "").strip().lower()
    if "@" not in e:
        return e
    local, domain = e.rsplit("@", 1)
    if domain == "googlemail.com":
        domain = "gmail.com"
    local = local.split("+", 1)[0]
    if domain in _DOT_INSENSITIVE:
        local = local.replace(".", "")
    return f"{local}@{domain}"


def expand_emails(input_file, url_col, email_col):
    print("=" * 50)
    print("STEP 1: Pre-processing CSV...")
    print("=" * 50)

    df = pd.read_csv(input_file, dtype=str)

    col_map = {c.lower(): c for c in df.columns}
    url_col_actual   = col_map.get(url_col.lower(), url_col)
    email_col_actual = col_map.get(email_col.lower(), email_col)

    print(f"  Detected URL column   : {url_col_actual}")
    print(f"  Detected Email column : {email_col_actual}")

    expanded_rows  = []
    no_email_rows  = 0
    expanded_multi = 0

    for _, row in df.iterrows():
        email_raw = str(row[email_col_actual])
        if email_raw.strip().lower() in ('nan', 'none'):
            email_raw = ''

        # Regex extraction: strips junk prefixes ("?sales@", "+info@") and works
        # with any separator, not just ":". Lowercased so dedup is reliable.
        emails = []
        seen = set()
        for e in EMAIL_FINDER.findall(email_raw):
            # lowercase, drop stray dots, strip a leading '+' artifact
            # ("+info@x" -> "info@x"); leading digits are kept (3dshop7@...).
            e = e.strip('.').lower().lstrip('+')
            if e and '@' in e and e not in seen:
                seen.add(e)
                emails.append(e)

        if not emails:
            # No email on this site — KEEP it as a lead with a blank email cell.
            # It still gets an Active/Inactive status and keeps all other columns;
            # the email step routes it to a separate "no_email" file.
            new_row = row.copy()
            new_row[email_col_actual] = ''
            expanded_rows.append(new_row)
            no_email_rows += 1
            continue

        if len(emails) > 1:
            expanded_multi += 1

        for email in emails:
            new_row = row.copy()
            new_row[email_col_actual] = email
            expanded_rows.append(new_row)

    clean_df = pd.DataFrame(expanded_rows).reset_index(drop=True)

    # Dedupe on the (website, email) PAIR, normalized so trivial variants
    # collapse: URL scheme/www/trailing-slash/case, and Gmail dot/+tag aliases.
    # The same email on a DIFFERENT website is kept. This trims the cleaned file
    # up front so the (slow) website check and the email step do less work.
    before_dedup = len(clean_df)
    clean_df = clean_df.assign(
        _ukey=clean_df[url_col_actual].map(_normalize_url),
        _ekey=clean_df[email_col_actual].map(_canonical_email),
    )
    clean_df = clean_df.drop_duplicates(subset=['_ukey', '_ekey'], keep='first')
    clean_df = clean_df.drop(columns=['_ukey', '_ekey']).reset_index(drop=True)
    removed_duplicates = before_dedup - len(clean_df)

    # Rename the URL column (e.g. "domain" -> "website") so it matches KEEP_COLUMNS.
    if RENAME_URL_TO and url_col_actual != RENAME_URL_TO:
        if RENAME_URL_TO in clean_df.columns:
            clean_df = clean_df.drop(columns=[RENAME_URL_TO])   # avoid name clash
        clean_df = clean_df.rename(columns={url_col_actual: RENAME_URL_TO})
        url_col_actual = RENAME_URL_TO

    # Keep ONLY the requested columns (in that order). Always keep the URL and
    # email columns even if someone edits KEEP_COLUMNS and forgets them.
    if KEEP_COLUMNS:
        keep = [c for c in KEEP_COLUMNS if c in clean_df.columns]
        for required in (url_col_actual, email_col_actual):
            if required in clean_df.columns and required not in keep:
                keep.append(required)
        dropped = [c for c in clean_df.columns if c not in keep]
        clean_df = clean_df[keep]
    else:
        dropped = []

    print(f"\n  Original rows        : {len(df)}")
    print(f"  No-email sites (kept): {no_email_rows}")
    print(f"  Expanded (multi)     : {expanded_multi}")
    print(f"  Removed (duplicates) : {removed_duplicates}")
    print(f"  Final rows           : {len(clean_df)}")
    print(f"  Columns kept         : {list(clean_df.columns)}")
    if dropped:
        print(f"  Columns dropped      : {dropped}")
    print()

    global LAST_RUN_STATS
    LAST_RUN_STATS = {
        "original_rows": len(df),
        "no_email_rows_at_clean": no_email_rows,
        "expanded_multi": expanded_multi,
        "removed_duplicates": removed_duplicates,
        "final_rows": len(clean_df),
    }

    return clean_df, url_col_actual, email_col_actual


# ---------------------------------------------------------------------------
# STEP 2: URL checking
# ---------------------------------------------------------------------------

def extract_visible_text(html: str) -> str:
    """
    Extract only the VISIBLE text from HTML, stripping out <script>, <style>,
    <noscript>, and HTML comments. This prevents false positives where dead
    phrases appear in JS error handlers, CSS comments, or hidden meta tags
    on otherwise healthy sites.
    """
    try:
        soup = BeautifulSoup(html, 'html.parser')
        for tag in soup(["script", "style", "noscript", "template"]):
            tag.decompose()
        return soup.get_text(separator=' ').lower()
    except Exception:
        # Fallback to raw HTML if parsing fails
        return html.lower()


def is_dead_content(html: str) -> bool:
    """Check if the VISIBLE page text contains known dead/unavailable store phrases."""
    visible_text = extract_visible_text(html)

    for phrase in DEAD_CONTENT_PHRASES:
        if phrase.lower() in visible_text:
            if DEBUG_DEAD_PHRASES:
                print(f"    [DEAD phrase matched: '{phrase}']")
            return True
    return False


# Number of times DNS / connection attempts are retried before giving up. Bulk
# runs (tens of thousands of domains, many workers) can transiently rate-limit
# the OS/router/ISP resolver; a single failure must NOT permanently mark a live
# store Dead, so we retry with backoff.
DNS_ATTEMPTS = 4
DNS_BACKOFF  = 0.4
HTTP_RETRIES = 2      # extra retries on timeout / connection error


def resolve_dns(hostname: str, attempts: int = DNS_ATTEMPTS,
                delay: float = DNS_BACKOFF) -> bool:
    """True if the host resolves. Resilient to transient failures under load:
    tries IPv4 (AF_INET) a few times with backoff — IPv4-only avoids slow/flaky
    IPv6 (AAAA) lookups — then one any-family attempt to catch IPv6-only hosts.
    Only returns False when the name genuinely will not resolve."""
    for i in range(attempts):
        try:
            socket.getaddrinfo(hostname, None, socket.AF_INET)
            return True
        except socket.gaierror:
            pass
        except Exception:
            pass
        if i < attempts - 1:
            time.sleep(delay * (i + 1))
    try:
        socket.getaddrinfo(hostname, None)   # IPv6-only / last chance
        return True
    except Exception:
        return False


def extract_hostname(url: str) -> str:
    """Extract hostname from a URL for DNS check."""
    url = url.replace('https://', '').replace('http://', '').split('/')[0]
    return url


def _classify(status_code, response) -> str:
    """Active/Dead from a real HTTP response. Unknown codes (e.g. 409) count as
    Active as long as a response came back — only DEAD_CODES or a known
    dead-store page are Dead."""
    if status_code in DEAD_CODES:
        return "Dead"
    if status_code in ACTIVE_CODES:
        return "Dead" if is_dead_content(response.text) else "Active"
    return "Active" if (response is not None and response.url) else "Dead"


def check_url(row_data):
    """Check if a URL is active or dead based on DNS + status code + page content.

    Robust to transient failures: DNS and HTTP are retried with backoff so a
    momentarily rate-limited resolver / connection does not wrongly flag a live
    store as Dead."""
    url = row_data.get(URL_COLUMN, '')
    original_url = str(url).strip()

    hostname = extract_hostname(original_url)
    if not hostname or not resolve_dns(hostname):
        return {**row_data, 'Status Code': None, 'Status': 'Dead'}

    def attempt(url_to_try, timeout):
        return requests.get(url_to_try, timeout=timeout, allow_redirects=True,
                            headers=HEADERS, verify=False)

    https_url = original_url if original_url.startswith('http') else 'https://' + original_url
    http_url = 'http://' + original_url.replace('https://', '').replace('http://', '')

    # Try https, retrying transient timeout/connection errors with backoff, then
    # fall back to http. Only Dead once every attempt has genuinely failed.
    for i in range(HTTP_RETRIES + 1):
        try:
            response = attempt(https_url, 15 + 5 * i)
            return {**row_data, 'Status Code': response.status_code,
                    'Status': _classify(response.status_code, response)}
        except requests.exceptions.SSLError:
            break  # cert problem — try plain http below
        except (requests.exceptions.Timeout,
                requests.exceptions.ConnectionError):
            if i < HTTP_RETRIES:
                time.sleep(0.5 * (i + 1))
                continue
        except Exception:
            break

    # http fallback (also retried once)
    for i in range(HTTP_RETRIES + 1):
        try:
            response = attempt(http_url, 20)
            return {**row_data, 'Status Code': response.status_code,
                    'Status': _classify(response.status_code, response)}
        except (requests.exceptions.Timeout,
                requests.exceptions.ConnectionError):
            if i < HTTP_RETRIES:
                time.sleep(0.5 * (i + 1))
                continue
            break
        except Exception:
            break

    return {**row_data, 'Status Code': None, 'Status': 'Dead'}


# ---------------------------------------------------------------------------
# STEP 3: File writer helper
# ---------------------------------------------------------------------------

def get_new_writer(status, index, fieldnames):
    filename = os.path.join(OUTPUT_DIR, f"{status}_websites_{index}.csv")
    f = open(filename, 'w', newline='', encoding='utf-8')
    writer = csv.DictWriter(f, fieldnames=fieldnames)
    writer.writeheader()
    print(f"  >> Created new file: {filename}")
    return f, writer


# ---------------------------------------------------------------------------
# MAIN
# ---------------------------------------------------------------------------

if __name__ == '__main__':
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    # Step 1 — Pre-process
    clean_df, url_col_actual, email_col_actual = expand_emails(INPUT_FILE, URL_COLUMN, EMAIL_COLUMN)

    CLEAN_FILE = os.path.join(OUTPUT_DIR, '_clean_input.csv')
    clean_df.to_csv(CLEAN_FILE, index=False)
    print(f"  Clean file saved to: {CLEAN_FILE}\n")

    # Step 2 — Check URLs
    print("=" * 50)
    print("STEP 2: Checking URLs...")
    print("=" * 50)

    active_file_index = 1
    dead_file_index   = 1
    active_count      = 0
    dead_count        = 0
    active_file       = None
    active_writer     = None
    dead_file         = None
    dead_writer       = None
    fieldnames        = None
    total_processed   = 0

    for chunk_num, chunk in enumerate(pd.read_csv(CLEAN_FILE, chunksize=CHUNK_SIZE, dtype=str)):

        rows = chunk.to_dict('records')

        if fieldnames is None:
            fieldnames = list(rows[0].keys()) + ['Status Code', 'Status']
            active_file, active_writer = get_new_writer('active', active_file_index, fieldnames)
            dead_file, dead_writer     = get_new_writer('dead', dead_file_index, fieldnames)

        for i in range(0, len(rows), BATCH_SIZE):
            batch = rows[i:i + BATCH_SIZE]

            with ThreadPoolExecutor(max_workers=MAX_WORKERS) as executor:
                futures = {executor.submit(check_url, row): row for row in batch}
                for future in as_completed(futures):
                    try:
                        result = future.result()
                        total_processed += 1

                        if result['Status'] == 'Active':
                            if active_count >= RECORDS_PER_FILE:
                                active_file.close()
                                active_file_index += 1
                                active_count = 0
                                active_file, active_writer = get_new_writer('active', active_file_index, fieldnames)
                            active_writer.writerow(result)
                            active_count += 1

                        else:
                            if dead_count >= RECORDS_PER_FILE:
                                dead_file.close()
                                dead_file_index += 1
                                dead_count = 0
                                dead_file, dead_writer = get_new_writer('dead', dead_file_index, fieldnames)
                            dead_writer.writerow(result)
                            dead_count += 1

                    except Exception as e:
                        print(f"  Row error: {e}")

        active_file.flush()
        dead_file.flush()
        print(f"  Chunk {chunk_num + 1} done — {total_processed} total | "
              f"{active_count} in current active file | {dead_count} in current dead file")

    active_file.close()
    dead_file.close()

    total_active = (active_file_index - 1) * RECORDS_PER_FILE + active_count
    total_dead   = (dead_file_index - 1)   * RECORDS_PER_FILE + dead_count

    print(f"""
==================== DONE ====================
Total URLs processed : {total_processed}
Total Active         : {total_active} across {active_file_index} file(s)
Total Dead           : {total_dead} across {dead_file_index} file(s)
Output folder        : {OUTPUT_DIR}/
==============================================
""")