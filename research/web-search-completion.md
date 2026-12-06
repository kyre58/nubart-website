# Google and Bing search discovery completion

**Status: incomplete.** The 60 AI prompt runs were not rerun. The ten pilot listings per engine for `real-time AI translation tools for events` were reused as requested. Search listing counts are separate from AI mention counts; this is discovery data, not evidence for vendor claims. Eligibility and final selection remain unverified.

## Query × engine matrix

`New` counts are new logged-out organic listings captured toward the 100 requested. `Total` includes the 20 reused pilot listings toward the 120 overall target.

| Exact query | Google new / total | Bing new / total | Notes |
|---|---:|---:|---|
| `real-time AI translation tools for events` (pilot reused) | 0 / 10 | 0 / 10 | Existing pilot retained; Google pilot's Vietnam locale note preserved. |
| `best instant AI translation tool for live events` | 10 / 10 | 10 / 10 | Bing page two supplied ranks 5–10. |
| `AI simultaneous interpretation for conferences without interpreters` | 10 / 10 | 0 / 0 | Bing page displayed a signed-in profile; observed results excluded from logged-out counts. |
| `KI Simultanübersetzung für Veranstaltungen` | 10 / 10 | 0 / 0 | Bing page displayed a signed-in profile; observed results excluded from logged-out counts. |
| `traducción simultánea con IA para eventos` | 10 / 10 | 0 / 0 | Bing page displayed a signed-in profile; observed results excluded from logged-out counts. |
| `traduzione simultanea IA per conferenze` | 10 / 10 | 0 / 0 | Bing page displayed a signed-in profile; observed results excluded from logged-out counts. |
| **Engine totals incl. pilot** | **50 / 60** | **10 / 20** | **60 new / 80 total out of 100 / 120.** |

Each completed Google run has ten organic listings. Rank 10 began on page two in all five Google runs. Bing query one had four organic listings on page one; ranks 5–10 began on page two. Ads, AI summaries, related queries and non-web modules were skipped. Search capture files keep page number, visible title, snippet, breadcrumb and identifiable tool names by run ID. Direct destination URLs are blank in the CSV when the result page did not expose a direct URL; visible breadcrumbs are retained in the captures.

## Locale and session notes

- The in-app Browser did not expose private browsing. A new tab was used for each query, and logged-out status was checked from the visible account control.
- Google showed a German interface. Germany was shown by IP on queries 1–3; the saved visible state for queries 4–5 did not expose region. The query text was submitted exactly, without quotes or filters.
- Bing query one showed English UI, `Sign in`, and no confirmed search region. Fresh tabs for queries 2–5 instead showed a signed-in Microsoft profile. Their result pages were inspected but excluded; no sign-out, verification bypass or alternate engine was used.
- The reused pilot remains as recorded: Google was Vietnamese UI with Vietnam shown; Bing was English UI with region unconfirmed.

## Unsuccessful attempts and remaining work

Validation found 26 pre-existing AI rows pointing to `captures/pilot-2026-12-04-signed-in.txt`, absent in this branch. Those are off-protocol signed-in Claude/Copilot pilot records; the original rows remain unchanged. All new search capture references resolve.

Bing logged-out organic listings for the last four exact queries remain uncollected (40 slots). The account state in the in-app Browser prevented a logged-out capture, and private browsing was unavailable. The discovery is therefore not complete. Record progress is saved for the 60 available new listings.

## Leading tools by search-listing count

Counts below are distinct normalized tool mentions per listing across the reused pilot and the 60 new logged-out listings; multiple tools in one listing each count once, and repeated mentions in the same listing do not add counts.

| Tool | Search listings |
|---|---:|
| Wordly | 12 |
| Maestra Live | 10 |
| Interprefy | 8 |
| Nubart TRANSLATE | 5 |
| Google Translate | 4 |
| ChatGPT | 3 |
| DeepL | 3 |
| Talo | 3 |
| Boostlingo | 2 |
| DeepL Voice | 2 |
| Events.Studio | 2 |
| Interactio | 2 |
| KUDO | 2 |
| LiveTranslation.ai | 2 |
| LiveVoice | 2 |

`research/selection-draft.csv` separately recounts the 60 accepted AI runs once per normalized tool per answer, excludes off-protocol runs and citation-only leads from AI mention totals, and keeps logged-out AI mentions, signed-in AI mentions, and search-listing counts in separate columns. Final eligibility and selection are unverified.
