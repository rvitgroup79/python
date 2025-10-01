import os
import csv
from urllib.parse import urljoin

def get_all_html_files(root_dir, base_url):
    """
    Recursively get all .html/.htm files under root_dir
    and convert them to full URLs.
    """
    urls = []
    for subdir, _, files in os.walk(root_dir):
        for file in files:
            if file.endswith('.html') or file.endswith('.htm'):
                full_path = os.path.join(subdir, file)
                # create relative path from root_dir
                rel_path = os.path.relpath(full_path, root_dir).replace("\\", "/")
                # join with base URL
                url = urljoin(base_url, rel_path)
                urls.append(url)
    return sorted(urls)

def save_to_csv(urls, filename='RV_full_urls.csv'):
    """Save URLs to CSV"""
    with open(filename, mode='w', newline='', encoding='utf-8') as file:
        writer = csv.writer(file)
        writer.writerow(['URL'])
        for url in urls:
            writer.writerow([url])
    print(f"\n✅ Saved {len(urls)} URLs to {filename}")

if __name__ == "__main__":
    root_dir = "./RV"  # path to your downloaded HTML folder
    base_url = "https://rvtechnologies.com/"  # website base URL

    all_urls = get_all_html_files(root_dir, base_url)
    save_to_csv(all_urls, 'RV_full_urls.csv')