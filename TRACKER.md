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
| 6 | Twilio | `twilio` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | twilio.com/docs/api/errors | Title 2026-12-03: "Backoff doesn't fix a concurrency 429" |
| 7 | Slack | `slack` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.slack.dev | Title 2026-11-28: "2025 change made 1 method 3,300× slower" |
| 8 | Discord | `discord` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | docs.discord.com | 429 funds the ban; 10K invalid/10min → Cloudflare ban |
| 9 | SendGrid | `sendgrid` | ✅ live | 2026-11-12 | ✅ | ✅ | ⚠️ manual | twilio.com/docs/sendgrid | No published numeric table; IP warm-up is the real ceiling |
| 10 | Firestore | `firestore` | ✅ live | 2026-11-28 | ✅ | ✅ | ⚠️ manual | firebase.google.com/docs/firestore/quotas | RESOURCE_EXHAUSTED has 2 meanings; hot-spot trap |
| 11 | Vercel | `vercel` | ✅ live | 2026-12-03 | ✅ | ✅ | ⚠️ manual | vercel.com/docs/limits | ~150 named limits; Retry-After sized to request |
| 12 | Supabase | `supabase` | ✅ live | 2026-12-04 | ✅ | ✅ | ⚠️ manual | supabase.com/docs/guides/platform | Three services, three failures; 6543 breaks prepared statements |
| 13 | Cloudflare | `cloudflare` | ✅ live | 2026-12-05 | ✅ | ✅ | ⚠️ manual | developers.cloudflare.com/fundamentals/api/reference/limits | 1,200/5min penalty box, dashboard shares the quota, IETF header format |
| 14 | Firebase | `firebase` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | **next** |
| 15 | Notion | `notion` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | 3 req/sec rolling average |
| 16 | Airtable | `airtable` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | 5 req/sec per base |
| 17 | Shopify | `shopify` | ⬜ | — | ⬜ | ⬜ | ⬜ | — | leaky bucket, 2 req/sec refill |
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

---

## 2. Content Gate Checklist

**Every new page must pass all 12 before marking ✅ in the ledger.**

| # | Check | Where it lives |
|---|---|---|
| 1 | `<title>` contains the exact query format and the primary number, **under 60 chars** (Bing threshold) | `<head>` |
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
| 2026-11-30 | Indie Hackers product | indiehackers.com/product/the-ceiling | Free, published | ✅ LIVE | NOFOLLOW — traffic play only; "Write a post" gate confirmed (Coming soon); images auto-generated as 3 homepage screenshots |
| 2026-11-30 | PeerPush | peerpush.com | Free queue | 🔄 submitted, live ~mid-Jan | Dofollow DR 74–77 |
| 2026-12-01 | MicroLaunch | microlaunch.net | Free queue, Business tab | 🔄 submitted, live ~early Feb 2027 | Dofollow DR 64 |
| 2026-12-01 | Fazier | fazier.com/launches/the-ceiling | Basic (free), badge placeholder | 🔄 pending ≤30d | DR 84 dofollow |
| 2026-12-01 | Uneed | uneed.best | Free line = Aug 7, 2027 | ⏸️ deferred, unscheduled | 8 months out |
| 2026-12-01 | Peerlist | peerlist.io | Signup pre-fills real name | ⛔ skipped | Real-name exposure |
| 2026-12-02 | Dev.to | dev.to/apiceilings/a-rate-limit-reference-got-0-95-ctr | Build-in-public lesson post (not a launch) | ✅ published | Title rewrites + GSC data as the story; 4 tags (webdev/api/seo/discuss); one author comment to seed discussion |
| 2026-12-03 | Google SERP | twilio.html | Organic result | ✅ first SERP evidence | Title truncated, site-name append |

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
| **Dec 5** | **Cloudflare page (13)** | — | ✅ **live** |
| **Dec 6–8** | **Twelve Tools (DR 82–84, ~72h, no badge)** | any | ⬜ **next — highest-certainty dofollow remaining** |
| Dec 5–6 | **GSC Links report** | 7 days after LibHunt | ⬜ verify backlink crawled |
| Dec 6–8 | Startup Fame (DR 84, badge) — second badge in `.badges` block | any | ⬜ |
| Dec 6–8 | **Firebase page (14)** + r/LocalLLaMA post | 14 pages | ⬜ **next page** |
| Dec 9–14 | Notion page (15) + HN regular submission | 15 pages + 3 HN comments | ⬜ |
| Dec 15–21 | Airtable page (16) + r/SaaS post | 16 pages | ⬜ |
| Dec 15–16 | Dev.to follow-up post (post-rewrite GSC numbers) | 2 weeks after Dec 2 | ⬜ |

**Recurring maintenance — every new page:** URL to IndexNow `urlList` (#12) · URL to `sitemap2.xml` · row to `index.html` · entry to `llms.txt` · GSC URL Inspection · Bing URL Inspection · schema validation.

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
| Peerlist | 77 | top-5 only, nofollow | skipped |

---

## 5. Weekly Signals

| Week ending | Pages live | GSC impressions | GSC clicks | CTR | Perplexity citation? | External links | Notes |
|---|---|---|---|---|---|---|---|
| 2026-11-15 | 9 | — | — | — | N / N / N | 0 | 9 pages. Bing + IndexNow live. All schema validated. |
| 2026-11-22 | 9 | 2,305 | 22 | 0.95% | N / N / N | 0 | SendGrid 2.31% CTR vs Slack 0.65%. GitHub differentiator queries at 46–48. |
| 2026-11-28 | 10 | 2,305 | 22 | 0.95% | N / N / N | **1** | LibHunt live — DR 66 dofollow. Criterion 2 RESOLVED. Firestore page 10. |
| 2026-12-05 | **13** | | | | | **1** | Vercel (11), Supabase (12), Cloudflare (13). Twilio title rewritten. Stripe title shortened to 46. Google SERP check 2026-12-03: twilio.html appears in organic results for "Twilio API rate limits" at position ~5 (below Twilio Help Center, below AI Overview). Title displayed is "Twilio API Rate Limits" + "GitHub Pages documentation" appended as site name — the em-dash trap-name is truncated. AI Overview cites Twilio's docs only, not the archive — expected for queries where the primary docs answer cleanly. Citation surface is narrower than assumed: only pages where the docs bury the answer are candidates. Day 60 custom domain fixes the site-name append. Twilio not rewritten to trap-name on 2026-11-28; consider rewriting it as a test. Pattern: archive wins "docs bury the answer" queries (Stripe 5 categories, Firestore 2 meanings, Supabase 6543, Vercel request-sized Retry-After) and loses "docs answer directly" queries (Twilio, OpenAI tier tables). Each new page should lead with the trap the docs bury, not the tier table. |
| 2026-12-06 | | | | | | | |
| 2026-12-13 | | | | | | | |
| 2026-12-20 | | | | | | | |
| 2026-12-27 | | | | | | | |
| **2027-02-06** | **Day 90 kill check** | **≥ 5,000 organic?** | | | **any citation?** | **≥ 1?** | **verdict: continue / stop** |

**Perplexity citation check:** ask `"Stripe API rate limit"` verbatim, look at the citation list. Screenshot. Y/N. Once a week, 3 queries, 2 minutes.

**Bing AI Performance:** Bing Webmaster Tools → AI Performance (BETA).

**ChatGPT citation:** ask "Stripe API rate limit" with web search on. Look at Sources. Y/N.

**CTR benchmark (GSC Nov 7–25):** trap-name titles average **2.4%** · give-the-answer titles average **0.58%**. **4× difference.** Watch Dec 6 and Dec 13 for the post-rewrite effect.

**Citation surface (learned 2026-12-03):** the archive wins queries where the primary docs bury the answer (Stripe 5 categories, Firestore 2 meanings, Supabase 6543, Vercel request-sized Retry-After, Cloudflare penalty box) and loses queries where they answer directly (Twilio, OpenAI tier tables). Each new page should lead with the trap.

---

## 6. Sponsor Pipeline

**Gate:** 30 pages + one real traffic month. Traffic month active (Nov 7–25). Pages are the blocker (13/30).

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
| 2026-12-01 | Uneed free line is Aug 7, 2027 | Product saved, unscheduled | Revisit only if link still wanted | ⏸️ deferred |
| 2026-12-01 | Peerlist signup pre-fills real name | Skipped | Skip directories requiring real names | ⛔ skipped |
| 2026-12-01 | Fazier badge placeholder in `index.html` footer | Placeholder renders as broken image | Paste Fazier's exact snippet when received | ⚠️ pending |
| **2026-12-03** | **Bing: openai.html "Discovered but not crawled" for 22 days (discovered Nov 11)** | **Page content verified — no block, no robots issue, valid schema. stripe.html indexed fine — openai is page-specific. Cause is Bing's crawl budget for github.io project paths** | **(1) Resubmit sitemap2.xml with current 13 URLs, (2) submit openai.html via Bing URL Submission (not URL Inspection), (3) wait. Expected to crawl Dec 10–20 when LibHunt's DR 66 dofollow is crawled by Bing and the domain gains a trust signal. The `github.io` crawl-budget theory is less supported after Dec 4 stripe.html indexed successfully — the domain is being crawled, individual URLs are queued separately** | **⚠️ active — structural, not fixable this week** |
| **2026-12-04** | **Bing "Title too long" warning on stripe.html — title 68 chars vs Bing's 60 sweet spot. Warning is archive-wide: all 11 pages are 68–107 chars** | **Title shortened to 46 chars by dropping redundant "(verified 2026-11-09)" — date still lives in dateModified, meta description, hero, all 8 answer blocks, and footer. Twilio rewritten to trap-name. The trap-name lands before truncation on every page so the SERP display still works, but the warning fires** | **Same fix needed on the remaining pages (9 after stripe + twilio). Batch fix later this week. Don't treat it as a blocker** | **⚠️ stripe+twilio fixed, 9 remaining** |

---

## 8. Corrections Log

| Date | Page | What was reported | By | Verdict | Action taken |
|---|---|---|---|---|---|
| 2026-11-05 | openai.html | TPM vs `Retry-After` — request bigger than remaining budget fails regardless of wait | Karolis (Dev.to) | ✅ valid, page gap | Reply accepted; token-count check added |
| 2026-12-03 | Internal — Vercel assumption | Tracker said Vercel headers were "decimal strings" | Self, on reading docs | ❌ wrong — docs specify integers | Page published with verified units; differentiator replaced |
| 2026-12-04 | supabase.html | Per-compute connection counts and Auth defaults not yet re-verified | Self, at publish time | ⚠️ unverified | Page ships with source URLs; verify at next audit |
| **2026-12-05** | **Internal — Cloudflare assumption** | **Tracker said "zone-wide plan inheritance; 1200/300s REST ceiling"** | **Self, on reading docs** | **❌ partially wrong — the real trap is the 5-minute penalty box and the shared dashboard quota, not plan inheritance** | **Page leads with the penalty box and the shared-quota consequence** |

---

## 9. Monetization Gates

| Rung | Gate | Status | Notes |
|---|---|---|---|
| 1. Sponsored line | 30 pages + one real traffic month | ⬜ | traffic month active; 17 more pages needed |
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
| Nov 30–Dec 6 | ⬜ | ⬜ | ✅ | ✅ | ✅ | | | 3 (Vercel, Supabase, Cloudflare) |

**Honest note:** three pages in three days is the fastest the cadence has run. The 30-page gate by Dec 19 needs 17 more pages in 14 days — 1.2 per day — which is still above the current pace. Either the pace changes or the gate date moves.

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
| 2026-12-02 | Dev.to second post: lesson post, not launch | First post (Nov 5) was the announcement. A second "here's my tool" post reads promotional. This post's frame is "here's what the data taught me about titles" — 90% finding, one link in context. Published 27 days after the first, which is close enough to the one-post-per-month guideline without violating its spirit. |
| 2026-12-03 | Bing crawl of github.io project path is slow — Day 60 Cloudflare migration now has two reasons, not one | The existing reason was zero crawler analytics on GitHub Pages. The second reason is that Bing's crawl budget for shared-host project paths is measured in weeks-to-months, which delays the ChatGPT Search pipeline. A custom domain at Day 60 fixes both. Day 90 kill check does not depend on Bing (Perplexity is on its own crawler, organic is GSC-tracked, external links already ≥1) |
| 2026-12-03 | First SERP evidence: twilio.html ranks in Google organic results | Confirms Google indexing works. AI Overview cites Twilio docs not the archive — because the docs already answer the query cleanly. The pattern: the archive wins "docs bury the answer" queries (Stripe 5 categories, Firestore 2 meanings, Supabase 6543, Vercel request-sized Retry-After) and loses "docs answer directly" queries (Twilio, OpenAI tier tables). Each new page should lead with the trap the docs bury, not the tier table. |
| 2026-12-03 | Site-name append ("GitHub Pages documentation") dilutes trap-name titles in SERP | Google auto-classifies the domain. On a custom domain with Organization schema, the site name would show as "The Ceiling." Day 60 Cloudflare migration fixes this on every page. Do not chase it tonight. |
| 2026-12-03 | Correction: Vercel headers are integers, not decimal strings | Page uses the two traps the docs actually contain |
| 2026-12-03 | Twilio title rewritten to trap-name | AI Overview cites Twilio docs not archive — title needs to promise something the docs don't say |
| 2026-12-04 | Correction: Supabase per-compute counts best-reconstructed | Page ships with source URLs; verify at next audit |
| 2026-12-04 | Stripe title shortened 68→46 | Bing flags titles >60. Date lives in five other places, so dropping it from the title loses nothing |
| 2026-12-04 | Title-length warning is archive-wide, not Stripe-specific | All 11 pages are 68–107 chars vs Bing's 60. The trap-name lands before truncation on every page so the SERP display still works, but the warning fires. Stripe fixed tonight by dropping the redundant date from the title; the other 10 need the same treatment in a batch. Fix one page at a time or in a single batch, but don't treat it as a blocker |
| 2026-12-04 | Bing inspection confirms stripe.html indexed successfully — "not crawled" on openai.html is page-specific, not site-wide | Last crawl Nov 25, page fetch successful, indexing allowed, JSON-LD parsed. The `github.io` crawl-budget theory from 2026-12-03 is now less supported — the domain is being crawled, individual URLs are queued separately. Stop treating openai.html as evidence of a domain problem; resubmit openai.html via Bing URL Submission individually instead |
| **2026-12-05** | **Cloudflare leads with the 5-minute penalty box, not the 1,200/5min number alone** | **"All API calls for the next five minutes will be blocked" is the sentence that changes a retry loop. A page that just listed 1,200/5min would duplicate Cloudflare's own docs** |
| **2026-12-05** | **Cloudflare's shared dashboard quota is the second differentiator** | **The dashboard, API key, and API token draw from the same 1,200/5min budget. A developer cannot debug an incident from the dashboard without burning the quota their automation just exhausted** |
| **2026-12-05** | **Cloudflare's IETF structured-field headers are the third differentiator** | **`Ratelimit` and `Ratelimit-Policy` replace `X-RateLimit-*`. Code ported from GitHub or Stripe reads `NaN` and then `Number(null) === 0` concludes "zero remaining"** |
| **2026-12-05** | **Next page is Firebase (14), then Notion (15)** | **Firebase's limits overlap Firestore's but the per-region Auth quota and the Spark plan daily caps are distinct traps. Notion's 3-requests-per-second rolling average is a fixed-window-vs-rolling-window trap that no other page covers** |
