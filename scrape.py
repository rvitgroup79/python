import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse, urldefrag
from collections import deque
import csv
import os

def normalize_url(url):
    """Normalize URL to remove duplicates (html vs slash, etc.)"""
    url, _ = urldefrag(url)  # remove #section
    parsed = urlparse(url)

    # drop query params
    path = parsed.path

    # remove .html or .htm
    if path.endswith(".html") or path.endswith(".htm"):
        path = path.rsplit(".", 1)[0]

    # normalize trailing slash
    if path != "/" and path.endswith("/"):
        path = path.rstrip("/")

    clean_url = f"{parsed.scheme}://{parsed.netloc}{path}"
    return clean_url.lower()

def get_all_urls(start_url, max_pages=500):
    visited = set()
    queue = deque([start_url])
    domain = urlparse(start_url).netloc
    urls = set()

    while queue and len(visited) < max_pages:
        url = queue.popleft()
        url = normalize_url(url)

        if url in visited:
            continue
        visited.add(url)

        try:
            response = requests.get(url, timeout=5)
            if "text/html" not in response.headers.get("Content-Type", ""):
                continue
        except requests.RequestException:
            continue

        soup = BeautifulSoup(response.text, "html.parser")

        for link in soup.find_all("a", href=True):
            full_url = urljoin(url, link["href"])
            full_url = normalize_url(full_url)
            parsed_url = urlparse(full_url)

            if parsed_url.netloc == domain and full_url.startswith("http"):
                if full_url not in visited and full_url not in queue:
                    queue.append(full_url)
                    urls.add(full_url)

    return sorted(urls)

def save_to_csv(urls, filename="urls.csv"):
    with open(filename, mode="w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)
        writer.writerow(["URL"])
        for url in urls:
            writer.writerow([url])
    print(f"\n✅ Saved {len(urls)} unique canonical URLs to {filename}")

if __name__ == "__main__":
    start_url = "https://www.code-brew.com/"
    all_urls = get_all_urls(start_url, max_pages=1000)
    save_to_csv(all_urls, "codebrew_urls.csv")