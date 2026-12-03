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
| 3 | Stripe | `stripe` | ✅ live | 2026-11-09 | ✅ | ✅ | ⚠️ manual | docs.stripe.com/rate-limits | Title rewritten 2026-11-28: "5 types of 429, by header" |
| 4 | GitHub | `github` | ✅ live | 2026-11-10 | ✅ | ✅ | ⚠️ manual | docs.github.com | Title rewritten 2026-11-28: "403 = permission OR rate limit" |
| 5 | AWS S3 | `aws-s3` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.aws.amazon.com | No fixed ceiling; 503 SlowDown has no Retry-After |
| 6 | Twilio | `twilio` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | twilio.com/docs/api/errors | Concurrency, not rate |
| 7 | Slack | `slack` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.slack.dev | Title rewritten 2026-11-28: "2025 change made 1 method 3,300× slower" |
| 8 | Discord | `discord` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.discord.com | 429 funds the ban; 10K invalid/10min → Cloudflare ban |
| 9 | SendGrid | `sendgrid` | ✅ live | 2026-11-12 | ✅ | ✅ | ⚠️ manual | twilio.com/docs/sendgrid | No published numeric table; IP warm-up is the real ceiling |
| 10 | Firestore | `firestore` | ✅ live | 2026-11-28 | ✅ | ✅ | ⚠️ manual | firebase.google.com/docs/firestore/quotas | RESOURCE_EXHAUSTED has 2 meanings; hot-spot trap |
| 11 | Vercel | `vercel` | ✅ live | 2026-12-03 | ✅ | ✅ | ⚠️ manual | vercel.com/docs/limits | ~150 named per-endpoint limits; Retry-After sized to the request; headers sometimes absent |
| 12 | Supabase | `supabase` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | **next** — connection pooling per compute size |
| 13 | Cloudflare | `cloudflare` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | zone-wide plan inheritance |
| 14 | Firebase | `firebase` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 15 | Notion | `notion` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 16 | Airtable | `airtable` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 17 | Shopify | `shopify` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | leaky bucket |
| 18 | Auth0 | `auth0` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | |
| 19 | AWS Lambda | `aws-lambda` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | concurrency, not RPM |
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

**Sitemap column legend:** ✅ = in working sitemap · ⚠️ manual = indexed via GSC URL Inspection / Bing URL Submission / IndexNow (sitemap unavailable) · ⬜ = not yet indexed

---

## 2. Content Gate Checklist

**Every new page must pass all 12 before marking ✅ in the ledger.**

| # | Check | Where it lives |
|---|---|---|
| 1 | `<title>` contains the exact query format and the primary number | `<head>` |
| 2 | `<meta name="description">` — 140–160 characters, includes the number and the date | `<head>` |
| 3 | JSON-LD `FAQPage` with `dateModified` matching visible date | `<head>` |
| 4 | Hero: number (huge), scope label, `Last verified: YYYY-MM-DD` | Above fold |
| 5 | Full table by tier/scope — no "contact sales" | Below fold |
| 6 | Error shapes — the actual JSON or XML | Below fold |
| 7 | Retry logic in code — honours that API's header | Below fold |
| 8 | One escape hatch | Below fold |
| 9 | `{api}/data.json` at repo root, matches visible numbers | Folder |
| 10 | Answer block (40–60 words) under every `<h2>` | Between heading and table |
| 11 | **8-question FAQ schema** — 4 surface + 4 differentiator | `<head>` |
| 12 | **`.github/workflows/indexnow.yml` `urlList` updated** | `.github/workflows/` |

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
| 2026-11-12 | Schema.org Validator | validator.schema.org | sendgrid.html | ✅ 0 errors, 8 FAQ items | all pages validated |
| 2026-11-28 | GSC Performance | Nov 7–25 report | ✅ 2,305 impressions, 22 clicks, 0.95% CTR | first real traffic signal |
| 2026-11-28 | Title rewrites | stripe / slack / github | Trap-name pattern | ✅ applied | watch CTR over 2 weeks |
| 2026-11-28 | Firestore page | firestore.html | Page 10 live | ✅ RESOURCE_EXHAUSTED 2-variant trap | cadence resumed |
| 2026-11-28 | LibHunt | libhunt.com/r/theceiling | Free, open source, MIT | ✅ **LIVE — auto-approved** | DR 66 dofollow; Activity 9.1; in 7 alternatives lists |
| 2026-11-30 | Indie Hackers | indiehackers.com/product/the-ceiling | Free, published | ✅ live | NOFOLLOW — traffic play only; post gated to established members |
| 2026-11-30 | PeerPush | peerpush.com | Free queue | 🔄 submitted, live ~mid-Jan | Dofollow DR 74–77 |
| 2026-12-01 | MicroLaunch | microlaunch.net | Free queue, Business tab | 🔄 submitted, live ~early Feb 2027 | Dofollow DR 64; after Day 90 — bonus only |
| 2026-12-01 | Fazier | fazier.com/launches/the-ceiling | Basic (free) — 3 comments + badge | 🔄 pending ≤30d | **DR 84 dofollow**; badge placeholder in index.html |
| 2026-12-01 | Uneed | uneed.best | Free line = Aug 7, 2027 | ⏸️ deferred, unscheduled | 8 months out — not viable this phase |
| 2026-12-01 | Peerlist | peerlist.io | Signup pre-fills real name | ⛔ skipped | Real-name exposure outweighs a top-5-only, nofollow link |
| 2026-12-02 | Dev.to | dev.to/apiceilings/a-rate-limit-reference-got-0-95-ctr | Lesson post (not a launch) | ✅ published | 1 comment from Odinaka Robert Nnamani; replied |

---

## 4. Distribution Calendar

| Week of | Channel | Gate | Status |
|---|---|---|---|
| Nov 9–15 | HN, `llms.txt`, IndexNow, meta descriptions, FAQ schema | — | ✅ done |
| Nov 28 | LibHunt | any | ✅ LIVE — first external link |
| Nov 30 | Indie Hackers | any | ✅ live (nofollow) |
| Nov 30–Dec 1 | PeerPush, MicroLaunch, Fazier, Uneed, Peerlist | any | ✅ done / deferred / skipped |
| Dec 2 | Dev.to lesson post | first post exists | ✅ published |
| Dec 3 | **Vercel page (11)** | — | ✅ live |
| **Dec 4–8** | **Twelve Tools (DR 82–84, ~72h, no badge, no campaign)** | any | ⬜ **next — highest-certainty dofollow remaining** |
| Dec 5 | **GSC Links report** | 7 days after LibHunt | ⬜ verify backlink crawled |
| Dec 6–8 | **Startup Fame (DR 84, badge)** — add second badge to the same `.badges` block | any | ⬜ |
| Dec 5–8 | Supabase page (12) + r/LocalLLaMA post | 12 pages | ⬜ |
| Dec 9–14 | Cloudflare page (13) + HN regular submission | 13 pages + 3 HN comments | ⬜ |
| Dec 15–21 | Firebase page (14) + r/SaaS post | 14 pages | ⬜ |
| Dec 15–16 | Dev.to follow-up post (post-rewrite GSC numbers) | 2 weeks after Dec 2 | ⬜ |

**Recurring maintenance — every new page:** URL to IndexNow `urlList` (#12) · URL to `sitemap2.xml` · row to `index.html` · entry to `llms.txt` · GSC URL Inspection · Bing URL Inspection · schema validation.

**Dofollow record:**
| Directory | DR | Link | Status |
|---|---|---|---|
| LibHunt | 66 | **dofollow** ✅ | live |
| PeerPush | 74–77 | dofollow | queued ~7wk |
| MicroLaunch | 64 | dofollow | queued ~2–3mo |
| Fazier | 84 | dofollow + badge | pending ≤30d |
| Uneed | 76 | conditional on launch-day score | deferred (Aug 2027) |
| Indie Hackers | 70+ | nofollow | live, traffic only |
| Peerlist | 77 | top-5 only, nofollow per check | skipped |
| Twelve Tools | 82–84 | dofollow | **next** |
| Startup Fame | 84 | dofollow + badge | after Twelve Tools |

---

## 5. Weekly Signals

| Week ending | Pages live | GSC impressions | GSC clicks | CTR | Perplexity citation? | External links | Notes |
|---|---|---|---|---|---|---|---|
| 2026-11-15 | 9 | — | — | — | N / N / N | 0 | 9 pages. Bing + IndexNow live. All schema validated. |
| 2026-11-22 | 9 | 2,305 | 22 | 0.95% | N / N / N | 0 | First traffic signal. SendGrid 2.31% CTR vs Slack 0.65%. GitHub differentiator queries at position 46–48. Pace ≈130 imp/day. |
| 2026-11-28 | 10 | 2,305 | 22 | 0.95% | N / N / N | **1** | LibHunt live — DR 66 dofollow. Criterion 2 RESOLVED. Firestore page 10. Title rewrites applied. |
| 2026-12-03 | **11** | | | | | **1** | Vercel page 11 live. Distribution: 1 dofollow live (LibHunt), 3 queued, 1 pending (Fazier), 1 skipped, 1 deferred. Dev.to lesson post published Dec 2. |
| 2026-12-06 | | | | | | | |
| 2026-12-13 | | | | | | | |
| 2026-12-20 | | | | | | | |
| 2026-12-27 | | | | | | | |
| **2027-02-06** | **Day 90 kill check** | **≥ 5,000 organic?** | | | **any citation?** | **≥ 1?** | **verdict: continue / stop** |

**Perplexity citation check:** ask `"Stripe API rate limit"` verbatim, look at the citation list. Screenshot. Y/N. Once a week, 3 queries, 2 minutes.

**Bing AI Performance:** Bing Webmaster Tools → AI Performance (BETA).

**ChatGPT citation:** ask "Stripe API rate limit" with web search on. Look at Sources. Y/N.

**CTR benchmark (GSC Nov 7–25):** trap-name titles average **2.4%** (SendGrid 2.31, OpenAI 2.38, Anthropic 2.50) · give-the-answer titles average **0.58%** (Slack 0.65, Stripe 0.51, GitHub 0.59). **4× difference.** Watch the Dec 6 and Dec 13 rows to see whether the Nov 28 rewrites moved it.

---

## 6. Sponsor Pipeline

**Gate:** 30 pages + one real traffic month. Traffic month active (Nov 7–25). Pages are the blocker (11/30).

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
| 2026-11-28 | Directory listings never shipped | LibHunt live; 3 queued; 1 pending; 1 deferred; 1 skipped | Twelve Tools next | 🔄 in progress |
| 2026-11-30 | Indie Hackers post gated to established members | Comment on 3–5 posts over 2 weeks | Retry mid-December | ⏸️ deferred |
| 2026-12-01 | Uneed free line is Aug 7, 2027 | Product saved, unscheduled | Revisit only if link still wanted later | ⏸️ deferred |
| 2026-12-01 | Peerlist signup pre-fills real name + personal email prefix | Skipped the directory | For directories requiring real individual names, skip them | ⛔ skipped |
| 2026-12-01 | Fazier badge placeholder in `index.html` footer | Placeholder renders as broken image until replaced | Paste Fazier's exact snippet when received | ⚠️ pending |

---

## 8. Corrections Log

| Date | Page | What was reported | By | Verdict | Action taken |
|---|---|---|---|---|---|
| 2026-11-05 | openai.html | TPM vs `Retry-After` — request bigger than remaining budget fails regardless of wait | Karolis (Dev.to) | ✅ valid, page gap | Reply accepted; token-count check added |
| **2026-12-03** | **Internal — Vercel assumption** | **Tracker previously said Vercel's `X-RateLimit-*` were "returned as decimal strings"** | **Self, on reading vercel.com/docs/limits** | **❌ wrong — docs specify integers** | **Page published with the verified units, and the differentiator replaced with the two traps the docs actually contain: dynamic-quota units and request-sized `Retry-After`** |

---

## 9. Monetization Gates

| Rung | Gate | Status | Notes |
|---|---|---|---|
| 1. Sponsored line | 30 pages + one real traffic month | ⬜ | traffic month active; 19 more pages needed |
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
| Nov 30–Dec 6 | ⬜ | ⬜ | ✅ | | | | | 1 (Vercel) |

**Honest note:** the cadence is running at roughly one page every several days, not one per night. Vercel (Dec 3) is the second page in six days. The 30-page gate by Dec 19 needs 19 more pages in 16 days — that is above one per day, which the current pace does not support. Either the pace changes or the gate date moves. Both are legitimate; pretending neither is the failure.

**If two ❌ in one week:** stop the cadence, log why in Decisions, restart at one page.

---

## 11. Decisions (append-only — never delete)

| Date | Decision | Reason |
|---|---|---|
| 2026-11-05 | Archive free forever | Paywalling kills citation, ranking, trust |
| 2026-11-08 | Migrate to Cloudflare Pages at ~Day 60 | GitHub Pages gives zero crawler analytics |
| 2026-11-08 | Moat = provenance + freshness discipline, not page volume | AI can generate volume; it cannot keep dated lines honest |
| 2026-11-09 | Stripe — five-way 429 diagnostic | `Stripe-Rate-Limited-Reason` distinguishes 5 rate limits |
| 2026-11-10 | GitHub — 403 disambiguation | GitHub returns 403 for both permission and rate limit |
| 2026-11-11 | AWS S3 / Twilio / Slack / Discord pages live | Each adds a distinct trap |
| 2026-11-11 | Answer blocks under every `<h2>` | Princeton/IIT-Delhi: up to 40% lift in AI visibility |
| 2026-11-11 | IndexNow via GitHub Action | CORS blocks fetch; Action on push = permanent automation |
| 2026-11-11 | FAQ schema expanded to 8 questions | 4 surface + 4 differentiator |
| 2026-11-12 | SendGrid — no published numeric table + IP warm-up | The real ceiling is warm-up |
| 2026-11-28 | Firestore — RESOURCE_EXHAUSTED has 2 meanings | One resets midnight Pacific, one scales in minutes |
| 2026-11-28 | Title rewrites: Stripe, Slack, GitHub | GSC proves trap-name titles 2.4% CTR vs 0.58% |
| 2026-11-28 | Viral mechanic = docs-led growth, not social | 429 → search exact error → land on page → fix → bookmark → return → tell colleague |
| 2026-11-28 | LibHunt submitted and auto-approved | First external link; DR 66 dofollow |
| 2026-11-30 | Correction: Indie Hackers is nofollow | Three 2026 sources; traffic play only |
| 2026-11-30 | Exemptions logged for LibHunt and Indie Hackers personal email | Backend-only addresses, never published |
| 2026-12-01 | Uneed deferred (free line Aug 2027); Peerlist skipped (real-name exposure) | Neither delivers a dofollow link inside the decision window |
| 2026-12-02 | Dev.to second post is a lesson post, not a launch | 90% finding, one link in context |
| **2026-12-03** | **Correction: Vercel's rate-limit headers are integers, not decimal strings** | **vercel.com/docs/limits specifies `Requests (integer)`, `Unix timestamp in seconds (integer)`, `Seconds (integer)`. The planned differentiator was wrong; the page uses the two traps the docs actually contain — dynamic-quota units and request-sized `Retry-After` — instead** |
| **2026-12-03** | **Vercel page leads with `Retry-After` semantics, not the header format** | **"Retry-After is the seconds until a request of the same size fits" is the sentence that changes a retry loop. The header-format detail is secondary and would have been a thin page on its own** |
| **2026-12-03** | **Twelve Tools is the next directory, ahead of Startup Fame** | **DR 82–84, dofollow on approval, ~72h, no badge, no campaign. Startup Fame needs a badge and shares the `.badges` block, so it comes after** |
