# The Ceiling — Operating Tracker

**Rule:** archive stays free forever. Revenue sits beside it, never inside it.
**Cadence:** 1 page per night, 5 nights/week. Every page = HTML + data.json + homepage row + sitemap entry + IndexNow Action URL + 8-question FAQ schema.
**Ritual:** the streak counter is the only metric that matters at 11pm. Everything else is downstream.

---

## 1. Page Ledger

| # | API | Slug | Status | HTML date | data.json | Home row | Sitemap | Source checked | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | OpenAI | `openai` | ✅ live | 2026-11-04 | ✅ | ✅ | ⚠️ manual | platform.openai.com | 503 + ramp rule; 8-question schema |
| 2 | Anthropic | `anthropic` | ✅ live | 2026-11-08 | ✅ | ✅ | ⚠️ manual | platform.claude.com | spend-cap 429; 8-question schema |
| 3 | Stripe | `stripe` | ✅ live | 2026-11-09 | ✅ | ✅ | ⚠️ manual | docs.stripe.com/rate-limits | Title shortened 2026-12-04 to 46 chars (Bing warning fix) |
| 4 | GitHub | `github` | ✅ live | 2026-11-10 | ✅ | ✅ | ⚠️ manual | docs.github.com | Title 2026-11-28: "403 = permission OR rate limit" |
| 5 | AWS S3 | `aws-s3` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.aws.amazon.com | No fixed ceiling; 503 SlowDown has no Retry-After |
| 6 | Twilio | `twilio` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | twilio.com/docs/api/errors | Rewritten 2026-12-05: hero "100 concurrent REST", title "Twilio 429: five codes, one retry" |
| 7 | Slack | `slack` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.slack.dev | Title 2026-11-28: "2025 change made 1 method 3,300× slower" |
| 8 | Discord | `discord` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.discord.com | 429 funds the ban; 10K invalid/10min → Cloudflare ban |
| 9 | SendGrid | `sendgrid` | ✅ live | 2026-11-12 | ✅ | ✅ | ⚠️ manual | twilio.com/docs/sendgrid | No published numeric table; IP warm-up is the real ceiling |
| 10 | Firestore | `firestore` | ✅ live | 2026-11-28 | ✅ | ✅ | ⚠️ manual | firebase.google.com/docs/firestore/quotas | RESOURCE_EXHAUSTED has 2 meanings; hot-spot trap |
| 11 | Vercel | `vercel` | ✅ live | 2026-12-03 | ✅ | ✅ | ⚠️ manual | vercel.com/docs/limits | ~150 named limits; Retry-After sized to request |
| 12 | Supabase | `supabase` | ✅ live | 2026-12-04 | ✅ | ✅ | ⚠️ manual | supabase.com/docs/guides/platform | Three services, three failures; 6543 breaks prepared statements |
| 13 | Cloudflare | `cloudflare` | ✅ live | 2026-12-05 | ✅ | ✅ | ⚠️ manual | developers.cloudflare.com | 1,200/5min penalty box, dashboard shares the quota, IETF header format |
| 14 | Firebase | `firebase` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | firebase.google.com/docs/database/usage/limits | 200,000 connections · Spark caps at 100 |
| 15 | Notion | `notion` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | developers.notion.com/reference/request-limits | 180/60s fixed window, not 3/sec |
| 16 | Airtable | `airtable` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | support.airtable.com/docs/managing-api-call-limits | 5/sec per base + 50/sec per token · no Retry-After |
| 17 | Shopify | `shopify` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | shopify.dev/docs/api/usage/limits | 40-request bucket, not 2/sec · float Retry-After |
| 18 | Auth0 | `auth0` | ✅ live | 2026-12-08 | ✅ | ✅ | ⚠️ manual | auth0.com/docs/troubleshoot | 2 burst / 2 per sec · burst and sustained stack |
| 19 | AWS Lambda | `aws-lambda` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | **next API page** · concurrency, not RPM |
| 20 | MongoDB Atlas | `mongodb-atlas` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 21 | Algolia | `algolia` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 22 | Mapbox | `mapbox` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 23 | Pinecone | `pinecone` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 24 | Replicate | `replicate` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 25 | Hugging Face | `huggingface` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 26 | Resend | `resend` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 27 | Linear | `linear` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 28 | Railway | `railway` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 29 | PlanetScale | `planetscale` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 30 | Coinbase | `coinbase` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |

**Audit rule:** every page re-checked at 90 days. `last_verified` never ages past 90 days without a re-check, or the citation engine is lying.

### Trap pages sub-ledger

Trap pages are one-intent pages that target a specific sub-query the primary API page cannot serve in one sentence. They are **not** numbered 1–30 — they supplement an existing API.

| # | Trap page | Parent API | Status | HTML date | data.json | Home row | Sitemap | Source checked | The trap it leads with |
|---|---|---|---|---|---|---|---|---|---|
| T1 | `github-secondary-rate-limit` | GitHub | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | docs.github.com | "Secondary rate limit" means concurrency, not request count |
| T2 | `stripe-lock-timeout` | Stripe | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | docs.stripe.com | Missing `Stripe-Rate-Limited-Reason` header = lock timeout |
| T3 | `cloudflare-mitigation-timeout` | Cloudflare | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | developers.cloudflare.com | 5-min penalty box; dashboard shares the quota |
| T4 | `supabase-prepared-statements` | Supabase | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | supabase.com/docs | Port 6543 = transaction mode, no prepared statements |
| T5 | `quota-exceeded` | Cross-vendor | ✅ live | 2026-12-07 | ✅ | ✅ | ✅ | platform.claude.com | A quota wall clears on a billing boundary, not a clock. Backoff is zero. |

**Trap-page audit rule:** same 90-day re-check applies. Trap page must contain one answer-block sentence that no primary doc says verbatim.

---

## 2. Content Gate Checklist

**Every new page must pass all 13 before marking ✅ in the ledger.**

| # | Check | Where it lives |
|---|---|---|
| 1 | `<title>` contains the exact query format and the primary number, **under 60 chars** | `<head>` |
| 2 | `<meta name="description">` — 140–160 characters, includes the number and the date | `<head>` |
| 3 | JSON-LD `FAQPage` with `dateModified` matching visible date | `<head>` |
| 4 | Hero: number (huge), scope label, `Last verified: YYYY-MM-DD` | Above fold |
| 5 | Full table by tier/scope — no "contact sales" | Below fold |
| 6 | Error shapes — the actual JSON or XML, or the Postgres FATAL | Below fold |
| 7 | Retry logic in code — branches on failure shape, honours the header format | Below fold |
| 8 | One escape hatch | Below fold |
| 9 | `{api}/data.json` at repo root, matches visible numbers | Folder |
| 10 | Answer block (40–60 words) under every `<h2>` | Between heading and table |
| 11 | **8-question FAQ schema** — 4 surface + 4 differentiator | `<head>` |
| 12 | **`.github/workflows/indexnow.yml` `urlList` updated** | `.github/workflows/` |
| 13 | **`<meta name="color-scheme" content="light dark">` included** | `<head>` |

**The stranger test:** if a developer who hit a throttle landed here cold, could they copy the number and the retry snippet in under 15 seconds? If not, the page is not done.

---

## 3. Distribution Log

| Date | Channel | URL | Format | Result | Follow-up |
|---|---|---|---|---|---|
| 2026-11-05 | Dev.to | dev.to/apiceilings/i-built-a-cross-api-rate-limit-reference | "I built X" story | 1 technical comment (Karolis) | replied — TPM correction accepted |
| 2026-11-05 | HN Show HN | — | — | ⛔ blocked, new-account gate | silent until ~Nov 14 |
| 2026-11-08–11 | GSC | search.google.com/search-console | manual URL Inspection × 6 | ✅ queued | check weekly |
| 2026-11-11 | Bing | bing.com/webmasters | Import from GSC → verified | ✅ Site added | sitemap submitted |
| 2026-11-11 | IndexNow | api.indexnow.org + GitHub Action | manual + auto on push | ✅ live | permanent |
| 2026-11-11 | HN | news.ycombinator.com | 3 threads read, 2 comments | ✅ no self-promotion | unlock ~Nov 14 |
| 2026-11-11 | Perplexity (baseline) | perplexity.ai | "Stripe API rate limit" | ⚠️ not cited | expected at day 7 |
| 2026-11-28 | GSC Performance | Nov 7–25 report | ✅ 2,305 impressions, 22 clicks, 0.95% CTR | first real traffic signal | |
| 2026-11-28 | Title rewrites | stripe / slack / github | Trap-name pattern | ✅ applied | watch CTR over 2 weeks |
| 2026-11-28 | LibHunt | libhunt.com/r/theceiling | Free, open source, MIT | ✅ **LIVE — auto-approved** | DR 66 dofollow; Activity 9.1; 7 alternatives lists |
| 2026-11-30 | Indie Hackers product | indiehackers.com/product/the-ceiling | Free, published | ✅ LIVE | NOFOLLOW — traffic play only |
| 2026-11-30 | PeerPush | peerpush.com | Free queue | 🔄 submitted, live ~mid-Jan | Dofollow DR 74–77 |
| 2026-12-01 | MicroLaunch | microlaunch.net | Free queue, Business tab | 🔄 submitted, live ~early Feb 2027 | Dofollow DR 64 |
| 2026-12-01 | Fazier | fazier.com/launches/the-ceiling | Basic (free), badge placeholder | 🔄 pending ≤30d | DR 84 dofollow |
| 2026-12-02 | Dev.to | dev.to/apiceilings/a-rate-limit-reference-got-0-95-ctr | Build-in-public lesson post | ✅ published | Title rewrites + GSC data as the story |
| 2026-12-03 | Google SERP | twilio.html | Organic result | ✅ first SERP evidence | Title truncated, site-name append |
| 2026-12-05 | GSC URL Inspection | twilio · 4 trap pages · homepage | manual × 6 | ✅ queued | wait 24–72h for re-crawl |
| 2026-12-05 | Bing URL Submission | 4 trap pages + twilio | manual per-URL | ⬜ next | per-URL, not sitemap resubmit |
| 2026-12-06 | Dev.to | dev.to/apiceilings/the-query-i-rank-1-for-is-a-copy-pasted-error-message | Build-in-public lesson post | ✅ published | 4 comments, 1 new trap page committed (`quota_exceeded`) |
| 2026-12-06 | Dev.to | dev.to/apiceilings/the-429-that-waiting-doesnt-fix | Bug story / soft trap page | ✅ published | 15 comments, highest engagement post so far. Max Kaya correction applied. |
| 2026-12-07 | GSC URL Inspection | quota-exceeded · homepage | manual × 2 | ✅ queued | 24–72h for re-crawl |

---

## 4. Distribution Calendar

| Week of | Channel | Gate | Status |
|---|---|---|---|
| Nov 9–15 | HN, `llms.txt`, IndexNow, meta descriptions, FAQ schema | — | ✅ done |
| Nov 28 | LibHunt | any | ✅ LIVE — first external link |
| Nov 30–Dec 1 | Indie Hackers, PeerPush, MicroLaunch, Fazier, Uneed, Peerlist | any | ✅ done / deferred / skipped |
| Dec 2 | Dev.to lesson post | first post exists | ✅ published |
| Dec 3 | Vercel page (11) | — | ✅ live |
| Dec 4 | Supabase page (12) | — | ✅ live |
| Dec 5 | Cloudflare page (13) | — | ✅ live |
| Dec 5 | 4 trap pages + twilio rewrite + index/sitemap/IndexNow update | — | ✅ live (17 pages, 18 URLs) |
| Dec 6 | Firebase (14), Notion (15), Airtable (16), Shopify (17) | — | ✅ live (17 APIs, 22 URLs) |
| Dec 7 | `quota-exceeded` trap page (T5) | — | ✅ live (23 URLs) |
| Dec 8 | Auth0 page (18) + CSS/Table fixes + Logo deployment | — | ✅ live (24 URLs) |
| **Dec 9–10** | **Twelve Tools (DR 82–84, ~72h, no badge)** | any | ⬜ **next — highest-certainty dofollow remaining** |
| Dec 9–14 | AWS Lambda page (19) + Dev.to Post 5 | 19 pages + 3 HN comments | ⬜ **next API page** |
| Dec 15–21 | MongoDB Atlas page (20) + r/SaaS post | 20 pages | ⬜ |

**Recurring maintenance — every new page:** URL to IndexNow `urlList` (#12) · URL to `sitemap2.xml` · row to `index.html` · entry to `llms.txt` · GSC URL Inspection · Bing URL Submission · schema validation.

**Dofollow record:**
| Directory | DR | Link | Status |
|---|---|---|---|
| LibHunt | 66 | **dofollow** ✅ | live |
| PeerPush | 74–77 | dofollow | queued ~7wk |
| MicroLaunch | 64 | dofollow | queued ~2–3mo |
| Fazier | 84 | dofollow + badge | pending ≤30d |
| Twelve Tools | 82–84 | dofollow | **next** |
| Startup Fame | 84 | dofollow + badge | after Twelve Tools |
| Uneed | 76 | conditional on score | deferred Aug 2027 |
| Indie Hackers | 70+ | nofollow | live, traffic only |

---

## 5. Weekly Signals

| Week ending | Pages live | GSC impressions | GSC clicks | CTR | Perplexity citation? | External links | Notes |
|---|---|---|---|---|---|---|---|
| 2026-11-15 | 9 | — | — | — | N / N / N | 0 | 9 pages. Bing + IndexNow live. All schema validated. |
| 2026-11-22 | 9 | 2,305 | 22 | 0.95% | N / N / N | 0 | SendGrid 2.31% CTR vs Slack 0.65%. |
| 2026-11-28 | 10 | 2,305 | 22 | 0.95% | N / N / N | **1** | LibHunt live — DR 66 dofollow. |
| 2026-12-05 | 17 | 4,637 | 37 | 0.80% | N / N / N | **1** | Twilio rewritten; 4 trap pages live. |
| 2026-12-08 | **24** (18 API + 5 trap) | | | | | **1** | Firebase, Notion, Airtable, Shopify, Auth0 live. `quota-exceeded` trap page live. Logo deployed. Mobile table fix deployed. |
| 2026-12-13 | | | | | | | |
| 2026-12-20 | | | | | | | |
| 2026-12-27 | | | | | | | |
| **2027-02-06** | **Day 90 kill check** | **≥ 5,000 organic?** | | | **any citation?** | **≥ 1?** | **verdict: continue / stop** |

**GSC baseline pull 2026-12-05 (Nov 7 – Dec 3):**
- Period 1 (Nov 7–30): 3,523 imp · 28 clicks · 0.79% · pos 12.7
- Period 2 (Dec 1–3): 1,114 imp · 9 clicks · 0.81% · pos 12.7
- Impressions growing (371/day Dec 1–3 vs 146/day Nov average) — CTR flat
- Top pages by impressions: slack 1,280 · github 738 · stripe 661 · sendgrid 634 · twilio 539 (0.19% CTR — the smoking gun)
- Device split: desktop 3,243 imp / 1.02% CTR / pos 8.29 · mobile 1,390 imp / 0.29% CTR / pos 14.7 (3.5× CTR gap)
- Country split: US 2,098 imp / 0.43% CTR · UK 212 imp / 2.83% CTR (US CTR 6.6× worse than UK — site-name append damage)

**Perplexity citation check:** ask `"Stripe API rate limit"` verbatim, look at the citation list. Screenshot. Y/N. Once a week, 3 queries, 2 minutes.

**CTR benchmark (GSC Nov 7–25):** trap-name titles average **2.4%** · give-the-answer titles average **0.58%**. **4× difference.** 

**Citation surface (learned 2026-12-03):** the archive wins queries where the primary docs bury the answer and loses queries where they answer directly. Each new page should lead with the trap.

---

## 6. Sponsor Pipeline

**Gate:** 30 pages + one real traffic month. Traffic month active (Nov 7–25). Pages are the blocker (24/30 after Dec 8 additions).

| Company | Why them | Contact | Role | Sent | Reply | Status |
|---|---|---|---|---|---|---|
| Svix | webhook infra, adjacent | — | — | — | — | ⬜ pre-gate |
| Standard Webhooks | open standard | — | — | — | — | ⬜ pre-gate |
| Hookdeck | webhook relay | — | — | — | — | ⬜ pre-gate |
| Sentry | error monitoring | — | — | — | — | ⬜ pre-gate |
| Datadog | observability | — | — | — | — | ⬜ pre-gate |
| Bearer | API monitoring | — | — | — | — | ⬜ pre-gate |
| Postman | API tooling | — | — | — | — | ⬜ pre-gate |
| Kong | API gateway | — | — | — | — | ⬜ pre-gate |
| Apigee (Google) | API gateway | — | — | — | — | ⬜ pre-gate |
| ReadMe | API documentation | — | — | — | — | ⬜ pre-gate |

**Template** (once gate met): 143 words, names their problem in their language, names their product, removes risk with "payment after first month," single hook. Subject: `Your tool should be the answer to "hit rate limit"`.

---

## 7. Infrastructure Blockers

| Date found | Issue | Workaround | Permanent fix | Status |
|---|---|---|---|---|
| 2026-11-08 | GSC "Could not be read" — GitHub Pages Content-Type bug | Manual URL Inspection per page | Custom domain (Day 60) | ⚠️ active |
| 2026-11-08 | `robots2.txt` inert at project path | Accept; sitemap + manual indexing | Custom domain (Day 60) | ⚠️ active |
| — | No crawler analytics on GitHub Pages | GSC + Bing are the only signals | Cloudflare Pages (Day 60) | ⚠️ active |
| 2026-11-11 | OG tags missing on all sub-pages | Homepage complete; sub-pages pending | Roll out on next verification pass | ⚠️ active |
| 2026-11-30 | Indie Hackers post gated to established members | Comment on 3–5 posts over 2 weeks | Retry mid-December | ⏸️ deferred |
| 2026-12-01 | Uneed free line is Aug 7, 2027 | Product saved, unscheduled | Revisit only if link still wanted | ⏸️ deferred |
| 2026-12-01 | Peerlist signup pre-fills real name | Skipped | Skip directories requiring real names | ⛔ skipped |
| 2026-12-01 | Fazier badge placeholder in `index.html` footer | Placeholder renders as broken image | Paste Fazier's exact snippet when received | ⚠️ pending |
| 2026-12-03 | Bing: openai.html "Discovered but not crawled" | Page content verified. Cause is Bing's crawl budget for github.io project paths | Resubmit via Bing URL Submission. Expected to crawl when LibHunt's dofollow is crawled. | ⚠️ active |
| 2026-12-04 | Bing "Title too long" warning archive-wide | Title shortened to 46 chars. Twilio 36 chars. | Same fix needed on remaining pages. | ⚠️ 9 remaining |
| 2026-12-05 | Mobile CTR 0.29% vs desktop 1.02% | Trap-name must land in first 50 chars. | Remaining 8 API pages to audit. | ⚠️ audit pending |
| 2026-12-05 | US CTR 0.43% vs UK 2.83% | Cause is "GitHub Pages documentation" site-name append. | Custom domain at Day 60 fixes on every page. | ⚠️ active — Day 60 |
| 2026-12-07 | Mobile tables visible as black blocks | Added `<meta name="color-scheme">` to all pages. Added explicit `color` and `background` rules to table CSS. | Fixed across all pages via `style.css` and page templates. | ✅ **resolved** |
| 2026-12-07 | Logo missing from nav; invisible in dark mode | Homepage lacked a `<nav>` block. CSS background SVGs do not inherit `currentColor`. | Added nav to `index.html`. Created dual SVGs (`logo-mark-light.svg`, `logo-mark-dark.svg`) swapped via `prefers-color-scheme`. | ✅ **resolved** |

---

## 8. Corrections Log

| Date | Page | What was reported | By | Verdict | Action taken |
|---|---|---|---|---|---|
| 2026-11-05 | openai.html | TPM vs `Retry-After` — request bigger than remaining budget fails regardless of wait | Karolis (Dev.to) | ✅ valid, page gap | Reply accepted; token-count check added |
| 2026-12-03 | Internal — Vercel assumption | Tracker said Vercel headers were "decimal strings" | Self, on reading docs | ❌ wrong — docs specify integers | Page published with verified units; differentiator replaced |
| 2026-12-04 | supabase.html | Per-compute connection counts and Auth defaults not yet re-verified | Self, at publish time | ⚠️ unverified | Page ships with source URLs; verify at next audit |
| 2026-12-05 | Internal — Cloudflare assumption | Tracker said "zone-wide plan inheritance; 1200/300s REST ceiling" | Self, on reading docs | ❌ partially wrong — the real trap is the 5-minute penalty box and the shared dashboard quota | Page leads with the penalty box and the shared-quota consequence |
| 2026-12-05 | Internal — twilio.html first draft | Proposed replacement led with "1 concurrent call per phone number (Voice)" — contradicted the existing `twilio/data.json` | Self, before deploy | ❌ wrong hero number + risk of overwriting richer data.json | Rewritten to hero "100 concurrent" + five-429 trap; data.json preserved unmodified |
| 2026-12-07 | Internal — index.html | Homepage had no `<nav>` block, so the new logo didn't render there. | Self, on checking the live site | ❌ missing element | Added `<nav>` to `index.html`. Logo now renders on every page. |
| 2026-12-07 | Internal — style.css | Logo background SVG was invisible in dark mode because CSS backgrounds don't inherit `currentColor`. | Self, on mobile testing | ❌ CSS limitation | Split into `logo-mark-light.svg` and `logo-mark-dark.svg`, swapped via `@media (prefers-color-scheme: dark)`. |
| 2026-12-07 | Internal — style.css | Mobile browsers forced dark mode on tables, leaving black text on black background. | Self, on mobile testing (reported) | ❌ missing browser hint | Added `color-scheme: light dark` to HTML root and explicit `color`/`background` to `th, td`. |
| **2026-12-08** | **quota-exceeded.html** | **Max Kaya (Dev.to) noted the SDK retries `maxRetries` (default 2) then raises. The wrapper was spinning, not the SDK. He also noted the header-first check is cheaper.** | **Max Kaya (Dev.to)** | **✅ valid, code gap** | **Updated page to lead with header-first check `!res.headers.get('retry-after')` and added `retry_after_header_present` to data.json.** |

---

## 9. Monetization Gates

| Rung | Gate | Status | Notes |
|---|---|---|---|
| 1. Sponsored line | 30 pages + one real traffic month | ⬜ | traffic month active; 6 more pages needed (24/30) |
| 2. Change alerts | 60 pages + change-detection | ⬜ | loss-aversion product |
| 3. MCP / API tier | 100 pages + MCP prototype | ⬜ | `last_verified_at` in every response |
| 4. Data licensing | 12 months of dated history | ⬜ | only rung that appreciates with age |
| — | First sponsor email | ⬜ | 20 named companies |

**Frozen rule:** no newsletter, no cookie banner, no hero image, no "premium" tag, no related-articles block, no share widget.

---

## 10. Streak

| Week | Mon | Tue | Wed | Thu | Fri | Sat | Sun | Pages this week |
|---|---|---|---|---|---|---|---|---|
| Nov 9–15 | ✅ | ✅ | ✅ | ✅ | ⬜ | ⬜ | ⬜ | 7 |
| Nov 16–22 | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | 0 |
| Nov 23–29 | ⬜ | ⬜ | ⬜ | ⬜ | ✅ | ⬜ | ⬜ | 1 (Firestore) |
| Nov 30–Dec 6 | ⬜ | ⬜ | ✅ | ✅ | ✅ | ⬜ | ⬜ | 3 API (Vercel, Supabase, Cloudflare) + 4 trap pages + twilio rewrite |
| Dec 7–13 | ✅ | ✅ | | | | | | 5 API (Firebase, Notion, Airtable, Shopify, Auth0) + 1 trap (quota-exceeded) + logo deploy + table fix |

**Honest note:** Dec 5–8 was the largest burst in the archive's history. It was driven by the Dev.to comments and the GSC diagnostic. The 30-page gate is now 6 pages away. Do not treat this as a new baseline; the next target is returning to the steady 1-page cadence with AWS Lambda.

**If two ❌ in one week:** stop the cadence, log why in Decisions, restart at one page.

---

## 11. Decisions (append-only — never delete)

| Date | Decision | Reason |
|---|---|---|
| 2026-11-05 | Archive free forever | Paywalling kills citation, ranking, trust |
| 2026-11-08 | Migrate to Cloudflare Pages at ~Day 60 | GitHub Pages gives zero crawler analytics |
| 2026-11-08 | Moat = provenance + freshness discipline, not page volume | AI can generate volume; it cannot keep dated lines honest |
| 2026-11-11 | Answer blocks under every `<h2>`, 8-question FAQ schema | Princeton/IIT-Delhi: up to 40% lift in AI visibility |
| 2026-11-11 | IndexNow via GitHub Action | CORS blocks fetch; Action on push = permanent automation |
| 2026-11-28 | Title rewrites: Stripe, Slack, GitHub | GSC proves trap-name titles 2.4% CTR vs 0.58% |
| 2026-11-28 | Viral mechanic = docs-led growth, not social | 429 → search exact error → land on page → fix → bookmark → return → tell colleague |
| 2026-11-28 | LibHunt submitted and auto-approved | First external link; DR 66 dofollow |
| 2026-11-30 | Correction: Indie Hackers is nofollow | Three 2026 sources; traffic play only |
| 2026-12-01 | Uneed deferred (Aug 2027); Peerlist skipped (real name) | Neither delivers a dofollow link inside the decision window |
| 2026-12-02 | Dev.to second post: lesson post, not launch | First post was the announcement. A second "here's my tool" post reads promotional. This post's frame is "here's what the data taught me about titles" — 90% finding, one link in context. |
| 2026-12-03 | Bing crawl of github.io project path is slow — Day 60 Cloudflare migration now has two reasons | The existing reason was zero crawler analytics. The second reason is that Bing's crawl budget for shared-host project paths is measured in weeks-to-months. |
| 2026-12-03 | First SERP evidence: twilio.html ranks in Google organic results | Confirms Google indexing works. AI Overview cites Twilio docs not the archive. The pattern: the archive wins "docs bury the answer" queries and loses "docs answer directly" queries. |
| 2026-12-03 | Site-name append ("GitHub Pages documentation") dilutes trap-name titles in SERP | Google auto-classifies the domain. On a custom domain with Organization schema, the site name would show as "The Ceiling." Day 60 fixes this. |
| 2026-12-04 | Stripe title shortened 68→46 | Bing flags titles >60. Date lives in five other places, so dropping it from the title loses nothing |
| 2026-12-05 | Cloudflare leads with the 5-minute penalty box, not the 1,200/5min number alone | "All API calls for the next five minutes will be blocked" is the sentence that changes a retry loop. |
| 2026-12-05 | Cloudflare's shared dashboard quota is the second differentiator | The dashboard, API key, and API token draw from the same 1,200/5min budget. |
| 2026-12-05 | Cloudflare's IETF structured-field headers are the third differentiator | `Ratelimit` and `Ratelimit-Policy` replace `X-RateLimit-*`. Code ported from GitHub or Stripe reads `NaN`. |
| 2026-12-05 | `twilio/data.json` is Case A — preserved unmodified. | Blind overwrite resets crawl signal, citation history, and the `last_verified_at` line. The twilio.html hero was rewritten to match the JSON, not the other way around. |
| 2026-12-05 | Trap pages are a separate page type from API overviews — not numbered 1–30 | The winning queries are panic queries with a distinct error message, not category queries. A category page cannot serve both. Trap pages are opportunistic. |
| 2026-12-05 | Trap pages target one panic query each, lead with the distinction the docs bury | The four trap pages built today serve four queries the tracker already ranks for or the GSC diagnostic shows as wins. |
| 2026-12-05 | Trap-page HTML must match the parent API's data.json | The twilio case proved this. The proposed HTML said "1 concurrent per number"; the existing JSON said "100 concurrent REST per account". The data.json is the source of truth. |
| 2026-12-05 | `last_verified` on twilio.html stays at 2026-11-11, not 2026-12-05 | We rewrote the presentation today but did not re-check Twilio's docs against source. Claiming 2026-12-05 on a "last verified" line without a fresh source check would be exactly the dishonesty this site is built to avoid. |
| 2026-12-05 | 6 URL Inspections queued: twilio, 4 trap pages, homepage | Twilio for the title re-read. 4 trap pages because they have never been indexed. Homepage because it currently ranks position 5.5 with only 10 impressions. |
| 2026-12-05 | Mobile CTR gap (0.29% vs 1.02%) is a title-truncation problem, not a page-experience problem | The trap-name must land before char 50. Mobile SERP truncates at ~50 chars on the title and ~120 on the description. |
| 2026-12-05 | Dofollow gate requires 30 pages — 17/30 after today, so 13 more pages needed | The trap pages count toward the 30. PeerPush (mid-Jan), MicroLaunch (~Feb 2027), Fazier (≤30d), Twelve Tools (Dec 6–8), Startup Fame (post-Twelve-Tools) are the dofollow pipeline. |
| 2026-12-07 | Brand colors locked: Ink (`#0a0a0a`), Paper (`#fafaf9`), Accent (`#b45309` / `#f59e0b`). | Consistency is the brand. The logo, the accents, the text, and the borders all draw from a single warm, high-contrast palette that works in both light and dark mode. |
| 2026-12-07 | Dual SVG logo for dark mode | CSS background images do not inherit `currentColor`. Using a single SVG meant the dark ring disappeared on dark mode mobile screens. Splitting into `logo-mark-light.svg` and `logo-mark-dark.svg` and toggling via `@media (prefers-color-scheme: dark)` fixes it permanently. |
| 2026-12-07 | Mobile tables need explicit `color` and `background` rules | When `<meta name="color-scheme">` is missing or ignored, mobile browsers apply "forced dark mode" which turns the table background black but leaves the text dark. Explicitly setting `color: var(--ink)` and `background: var(--paper-elevated)` on `th, td` prevents the browser from breaking the contrast. |
| 2026-12-07 | `quota-exceeded` trap page added | Built because a Dev.to commenter (`smtahosin`) provided the exact error string. This page covers Anthropic, OpenAI, and Gemini quota walls — all return 429, none clear on a clock, and all require a different action than a rate limit. |
| 2026-12-08 | Next API page is AWS Lambda (19) | Auth0's rate limits are distinct: the Management API and the Authentication API have separate buckets. The tenant-wide and per-endpoint limits, plus the 429 `too_many_requests` error, make it the right next step. |
| 2026-12-08 | Max Kaya (Dev.to) correction applied to quota-exceeded.html | The SDK honors `maxRetries` (default 2). The wrapper was spinning, not the SDK. Header-first check `!res.headers.get('retry-after')` is cheaper than parsing JSON. `retry_after_header_present` added to `data.json` for machine readability. |

---

## 12. Future Dev.to Post Pipeline

These posts are queued for future publication, based on the psychology and marketing patterns that worked for "The 429 that waiting doesn't fix" (vulnerability, specificity, shared developer pain, and the AI-era trust vacuum).

| # | Title | Hook / Angle | Target Date |
|---|---|---|---|
| 1 | **I added a caching layer and the 429s got worse.** | The Pratfall Effect. Explains caching the *wrong* response (like a 429 or 503) locks you into a throttled state. | TBD |
| 2 | **The LLM wrote a perfectly valid error code for a limit that doesn't exist.** | AI-era trust vacuum. The trap of hallucinated API limits. Why human-verified docs are the antidote. | TBD |
| 3 | **I spent 3 hours debugging a JSON payload. It was a trailing comma.** | Shared developer trauma. The cognitive load of modern dev tools. | TBD |
| 4 | **What 22 pages taught me about the "zero-click" search era.** | Data-driven vulnerability. Optimizing for AI Overviews and SERP snippets. | TBD |
| 5 | **The scariest bug I shipped didn't throw an error. It just returned 200 OK.** | Fear. The worst bugs silently corrupt data or send false success signals. | TBD |
| 6 | **I automated my documentation and Google stopped indexing it.** | Counter-intuitive failure. How AI-generated content or bulk CI/CD deployments trip spam filters. | TBD |
| 7 | **Why I stopped writing retry logic from scratch.** | Exhaustion. Comparing standard retry libraries and why most fail at distinguishing quotas from rate limits. | TBD |
| 8 | **A 429 is a symptom. The real bug is your state machine.** | Deep technical insight. How hitting rate limits usually means your architecture is out of sync. | TBD |
| 9 | **I tracked 48 clones of my GitHub repo. Here's what they did.** | Curiosity and social proof. Analyzing traffic, forks, and the realization that open-sourcing data is the moat. | TBD |
| 10 | **The 3 lines of CSS that fixed my mobile conversion rate.** | Extreme specificity and high-value payoff. The `color-scheme` meta tag fix. | TBD |
