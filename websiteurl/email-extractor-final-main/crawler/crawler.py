import concurrent.futures
from urllib.parse import urljoin, urlparse
import traceback

from crawler.downloader import Downloader
from extractor.extractor import Extractor
from engine.priority_queue import PriorityQueue
from config import (
    BLOCKED_PAGE_STOP_THRESHOLD,
    CRAWLER_PAGE_WORKERS,
    CRAWL_DEPTH,
    MAX_PAGES,
)

SEED_PATHS = [
    "contact", "contact-us", "contactus", "get-in-touch", "reach-us",
    "connect", "contact-me", "contact-form",
    "about", "about-us", "team", "our-team", "leadership", "staff",
    "people", "management", "support", "help", "customer-service", "faq", "privacy",
    "privacy-policy", "terms", "terms-and-conditions", "legal", "imprint",
    "company", "our-company", "who-we-are", "locations", "offices",
    "head-office", "sitemap", "sitemap.xml", "robots.txt", "humans.txt",
    "security.txt", ".well-known/security.txt"
]

class Crawler:
    def __init__(self, downloader=None, extractor=None):
        self.downloader = downloader or Downloader()
        self.extractor = extractor or Extractor()

    def crawl(self, task):
        """
        Run the crawling process for a single WebsiteTask.
        Updates task in-place and returns it.
        """
        print(f"[CRAWLER] Starting crawl for {task.url}")
        queue = PriorityQueue()

        # Step 1: Download the homepage first to establish base URL and domain
        homepage_url = task.url
        task.mark_visited(homepage_url)
        
        page = self.downloader.download(homepage_url, allow_alternates=True)
        if not page.success:
            print(f"[CRAWLER] Homepage failed for {homepage_url}. Ending crawl.")
            task.page_failed()
            task.finish("DEAD_SITE")
            return task

        task.page_success()
        if page.blocked:
            task.page_blocked()
        
        # Save response time of homepage for status report
        task.response_time = page.response_time
        task.final_url = page.final_url
        task.homepage_status_code = page.status_code
        task.homepage_blocked = page.blocked

        # Extract homepage data
        try:
            result = self.extractor.extract(page)
            self._merge_result_to_task(task, result, page)
        except Exception as e:
            print(f"[CRAWLER] Error extracting homepage {homepage_url}: {e}")

        # Establish final base URL and domain
        final_homepage_url = page.final_url
        try:
            parsed_base = urlparse(final_homepage_url)
            base_domain = parsed_base.netloc.lower().lstrip("www.")
        except Exception as e:
            print(f"[CRAWLER] Error parsing final URL {final_homepage_url}: {e}")
            task.finish("INVALID_URL")
            return task

        if not base_domain:
            task.finish("INVALID_URL")
            return task

        # Step 2: Seed the queue with the 25 key paths resolved against final homepage URL
        for path in SEED_PATHS:
            seed_url = urljoin(final_homepage_url, path)
            # Ensure it is on the same domain and not visited yet
            try:
                parsed_seed = urlparse(seed_url)
                if parsed_seed.netloc.lower().lstrip("www.") == base_domain:
                    queue.push_auto(seed_url, depth=1)
            except Exception:
                continue

        # Also push homepage discovered links
        if page.internal_links:
            for link in page.internal_links:
                queue.push_auto(link, depth=1)

        # Step 3: Concurrent crawl loop for remaining pages
        max_workers = CRAWLER_PAGE_WORKERS
        active_futures = {}

        with concurrent.futures.ThreadPoolExecutor(max_workers=max_workers) as executor:
            while active_futures or not queue.empty():
                if self._should_stop_blocked(task):
                    break

                # Enqueue new download requests up to concurrency limit and page limit
                while not queue.empty() and len(active_futures) < max_workers:
                    if task.pages_crawled + len(active_futures) >= MAX_PAGES:
                        break

                    popped = queue.pop()
                    if popped is None:
                        break

                    url, depth = popped
                    if url in task.visited:
                        continue

                    # Double check same-domain
                    try:
                        parsed_url = urlparse(url)
                        if parsed_url.netloc.lower().lstrip("www.") != base_domain:
                            continue
                    except Exception:
                        continue

                    task.mark_visited(url)
                    future = executor.submit(self.downloader.download, url)
                    active_futures[future] = (url, depth)

                if not active_futures:
                    break

                # Wait for at least one download to complete
                done, _ = concurrent.futures.wait(
                    active_futures.keys(),
                    return_when=concurrent.futures.FIRST_COMPLETED
                )

                for future in done:
                    url, depth = active_futures.pop(future)
                    try:
                        downloaded_page = future.result()
                    except Exception as e:
                        print(f"[CRAWLER] Thread download exception for {url}: {e}")
                        task.page_failed()
                        continue

                    if not downloaded_page.success:
                        task.page_failed()
                        continue

                    task.page_success()
                    if downloaded_page.blocked:
                        task.page_blocked()

                    # Run extraction on downloaded page
                    try:
                        extracted_result = self.extractor.extract(downloaded_page)
                        self._merge_result_to_task(task, extracted_result, downloaded_page)
                    except Exception as e:
                        print(f"[CRAWLER] Extraction error for {url}: {e}")
                        traceback.print_exc()

                    if self._should_stop_blocked(task):
                        break

                    if downloaded_page.blocked:
                        continue

                    # Queue links from this page if depth < CRAWL_DEPTH
                    if depth < CRAWL_DEPTH:
                        for link in downloaded_page.internal_links:
                            if link not in task.visited:
                                queue.push_auto(link, depth=depth + 1)

        # Set final crawl status
        if task.pages_crawled == 0 and task.pages_failed > 0:
            task.finish("DEAD_SITE")
        elif task.emails:
            task.finish("EMAIL_FOUND")
        elif task.contact_forms:
            task.finish("CONTACT_FORM_ONLY")
        elif task.homepage_blocked and task.pages_crawled < 3:
            # Only mark as BLOCKED if homepage was blocked and we barely crawled
            task.finish("BLOCKED_NO_EMAIL")
        else:
            task.finish("NO_EMAIL_FOUND")

        print(f"[CRAWLER DONE] {task.url} -> {task.status} (Pages: {task.pages_crawled}, Failed: {task.pages_failed}, Blocked: {task.pages_blocked}, Emails: {len(task.emails)})")
        return task

    def _should_stop_blocked(self, task):
        # Only stop if homepage is blocked AND we've hit significant blocking
        # Don't stop just because some pages are blocked - many false positives
        return (
            not task.emails
            and task.homepage_blocked
            and task.pages_crawled >= 20  # Increased threshold - more lenient
            and task.pages_blocked >= (task.pages_crawled * 0.9)  # 90% blocked to stop
        )

    def _merge_result_to_task(self, task, result, page):
        """
        Merge extraction results (emails, pdfs, contact forms) into the task state.
        """
        # Save response time of the page if it has emails
        if result.emails:
            task.response_time = page.response_time

        # Merge discovered emails with source tracking
        for email, detail in result.email_details.items():
            task.add_email(
                email=email,
                source=detail["source"],
                confidence=detail["confidence"],
                source_url=detail.get("url", page.final_url)
            )

        # Merge PDFs and Contact forms
        for pdf in result.pdf_links:
            task.add_pdf(pdf)

        for form in result.contact_forms:
            task.add_contact_form(form)
