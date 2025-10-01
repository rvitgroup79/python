import requests
import xml.etree.ElementTree as ET

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                  "AppleWebKit/537.36 (KHTML, like Gecko) "
                  "Chrome/120.0.0.0 Safari/537.36"
}

def strip_namespace(tag):
    if "}" in tag:
        return tag.split("}", 1)[1]
    return tag

def fetch_urls_from_sitemap(sitemap_url, visited=None):
    if visited is None:
        visited = set()

    urls = []
    try:
        response = requests.get(sitemap_url, headers=HEADERS, timeout=10)
        response.raise_for_status()
    except Exception as e:
        print(f"Error fetching {sitemap_url}: {e}")
        return urls

    try:
        root = ET.fromstring(response.content)
    except ET.ParseError as e:
        print(f"Error parsing {sitemap_url}: {e}")
        return urls

    root_tag = strip_namespace(root.tag)

    if root_tag == "sitemapindex":
        for sitemap in root:
            if strip_namespace(sitemap.tag) == "sitemap":
                for child in sitemap:
                    if strip_namespace(child.tag) == "loc":
                        sub_sitemap_url = child.text.strip()
                        if sub_sitemap_url not in visited:
                            visited.add(sub_sitemap_url)
                            print(f"Fetching sub-sitemap: {sub_sitemap_url}")
                            urls.extend(fetch_urls_from_sitemap(sub_sitemap_url, visited))

    elif root_tag == "urlset":
        for url in root:
            if strip_namespace(url.tag) == "url":
                for child in url:
                    if strip_namespace(child.tag) == "loc":
                        urls.append(child.text.strip())

    return urls


if __name__ == "__main__":
    sitemap_url = "https://www.code-brew.com/sitemap_index.xml"
    all_urls = fetch_urls_from_sitemap(sitemap_url)

    print(f"\nTotal URLs fetched: {len(all_urls)}")
    for u in all_urls:
        print(u)

    with open("code-brew_urls.txt", "w", encoding="utf-8") as f:
        for u in all_urls:
            f.write(u + "\n")