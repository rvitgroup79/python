# Lead Pipeline

A small toolkit that turns a raw list of Shopify/store websites into
campaign-ready, AI-personalized leads. Every step has a friendly window — you
don't need the command line.

## Start here (double-click)

**`Start Here.bat`** → opens the **Launcher**, a menu with one button per step.
Each tool opens in its own window; work top to bottom.

| Step | Tool | What it does |
|------|------|--------------|
| **1. Verify** | `verifier_gui.py` | Clean the input CSV, check which sites are live, pre-filter emails (syntax / disposable / duplicates) so only good rows go to the paid tool (Reoon). |
| **+ Find emails** | `email_extractor_gui.py` | *Optional.* Crawl the sites of rows that had no email and fill in any address found. |
| **2. AI enrichment** | `ai_enrich_gui.py` | Add `ai_*` personalization columns (subject lines, opening line, industry, platform, suggested services…) to your final Reoon data — **CSV or Google Sheet**. |

*(You can also skip the menu and double-click **`Start AI Enrichment.bat`** to go
straight to Step 2.)*

---

## One-time setup

1. **Install dependencies** (once):
   ```powershell
   cd c:\python\websiteurl
   pip install -r requirements.txt
   ```
2. **Add your OpenAI key** (needed for Step 2 only):
   - In the Launcher (or the AI Enrichment window) click **Open .env**.
   - Replace `sk-your-openai-key-here` with your real key. Save.
   - The window shows **✓ OpenAI key detected** once it's set. `.env` is
     git-ignored, so your key is never committed.

---

## Step 2 — AI enrichment, in detail

Open it from the Launcher, or double-click **`Start AI Enrichment.bat`**.

Pick one of two sources at the top:

- **📄 CSV file** *(recommended, the default)* — choose your input CSV; it writes
  a new `..._ai_enriched.csv` next to it. Your original file is untouched.
- **🟩 Google Sheet** — enrich a sheet **in place** (the `ai_*` columns are added
  to the sheet). Needs the one-time Google setup below.

Options:
- **Test mode** — runs an offline mock model: **no API key, $0**. Use it first to
  preview exactly what columns you'll get.
- **Row limit** — set e.g. `20` for a small first real run before doing the whole
  file.
- **Model** — `gpt-4o-mini` (≈ **$25 / 100k rows**) or `gpt-4o` (better, pricier).

Before any paid run it shows an **estimated cost and asks you to confirm**. Runs
are **resumable** — rows already done (`ai_status = ok`) are skipped and never
billed twice, so you can stop and re-run any time.

### Google Sheet setup (only if you use that mode)

1. In <https://console.cloud.google.com/> create a project.
2. **APIs & Services → Library** → enable **Google Sheets API** and **Google
   Drive API**.
3. **Credentials → Create credentials → Service account**, then **Keys → Add key
   → JSON**. Save the file as **`creds.json`** next to these scripts.
4. Open the JSON, copy the `client_email`, and **Share** your sheet with that
   address as **Editor**.

Full detail is in [AI_ENRICHMENT_README.md](AI_ENRICHMENT_README.md).

---

## For the command line (optional)

The GUIs just drive these scripts, which still work directly:

```powershell
# preview 20 rows, free
python ai_enrich_csv.py in.csv out.csv --mock --limit 20
# real run
python ai_enrich_csv.py in.csv out.csv --workers 8
# google sheet
python ai_enrich_sheet.py --sheet-url "<url>" -c creds.json
```

## Files

- `launcher.py` — the main-menu hub.
- `ai_enrich_gui.py` — Step 2 GUI (CSV + Google Sheet).
- `ai_enrich_core.py` / `ai_enrich_csv.py` / `ai_enrich_sheet.py` — the engine
  and its two adapters (swap the model/provider in one place).
- `verifier_gui.py`, `email_extractor_gui.py` — Step 1 and the email extractor.
- `.env` — your OpenAI key (git-ignored). `.env.example` is the template.
