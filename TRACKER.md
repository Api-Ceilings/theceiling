# The Ceiling — Operating Tracker

**Rule:** archive stays free forever. Revenue sits beside it, never inside it.
**Cadence:** 1 page per night, 5 nights/week.
**Ritual:** the streak counter is the only metric that matters at 11pm.

---

## 1. Page Ledger

| # | API | Slug | Status | HTML date | data.json | Home row | Sitemap | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | OpenAI | `openai` | ✅ live | 2026-11-04 | ✅ | ✅ | ⚠️ manual | 503 + ramp rule |
| 2 | Anthropic | `anthropic` | ✅ live | 2026-11-08 | ✅ | ✅ | ⚠️ manual | spend-cap 429 |
| 3 | Stripe | `stripe` | ✅ live | 2026-11-09 | ✅ | ✅ | ⚠️ manual | Title 46 chars |
| 4 | GitHub | `github` | ✅ live | 2026-11-10 | ✅ | ✅ | ⚠️ manual | 403 = permission OR rate limit |
| 5 | AWS S3 | `aws-s3` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | 503 SlowDown no Retry-After |
| 6 | Twilio | `twilio` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | Five 429 codes, one retry |
| 7 | Slack | `slack` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | 1 method 3,300× slower |
| 8 | Discord | `discord` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | 429 funds the ban |
| 9 | SendGrid | `sendgrid` | ✅ live | 2026-11-12 | ✅ | ✅ | ⚠️ manual | IP warm-up is the ceiling |
| 10 | Firestore | `firestore` | ✅ live | 2026-11-28 | ✅ | ✅ | ⚠️ manual | RESOURCE_EXHAUSTED 2 meanings |
| 11 | Vercel | `vercel` | ✅ live | 2026-12-03 | ✅ | ✅ | ⚠️ manual | ~150 named limits |
| 12 | Supabase | `supabase` | ✅ live | 2026-12-04 | ✅ | ✅ | ⚠️ manual | 6543 breaks prepared statements |
| 13 | Cloudflare | `cloudflare` | ✅ live | 2026-12-05 | ✅ | ✅ | ⚠️ manual | 5-min penalty box |
| 14 | Firebase | `firebase` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | Spark caps at 100 |
| 15 | Notion | `notion` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | 180/60s fixed window |
| 16 | Airtable | `airtable` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | No Retry-After header |
| 17 | Shopify | `shopify` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | 40-request bucket |
| 18 | Auth0 | `auth0` | ✅ live | 2026-12-08 | ✅ | ✅ | ⚠️ manual | Burst 2, sustained 993 remaining |
| 19 | AWS Lambda | `aws-lambda` | ⬜ | — | ⬜ | ⬜ | ⬜ | **next** — concurrency, not RPM |
| 20 | MongoDB Atlas | `mongodb-atlas` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 21 | Algolia | `algolia` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 22 | Mapbox | `mapbox` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 23 | Pinecone | `pinecone` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 24 | Replicate | `replicate` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 25 | Hugging Face | `huggingface` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 26 | Resend | `resend` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 27 | Linear | `linear` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 28 | Railway | `railway` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 29 | PlanetScale | `planetscale` | ⬜ | — | ⬜ | ⬜ | ⬜ | |
| 30 | Coinbase | `coinbase` | ⬜ | — | ⬜ | ⬜ | ⬜ | |

### Trap pages sub-ledger

| # | Trap page | Parent API | Status | HTML date | data.json | Home row | Sitemap | The trap |
|---|---|---|---|---|---|---|---|---|
| T1 | `github-secondary-rate-limit` | GitHub | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | Secondary = concurrency |
| T2 | `stripe-lock-timeout` | Stripe | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | Missing header = lock timeout |
| T3 | `cloudflare-mitigation-timeout` | Cloudflare | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | 5-min penalty box |
| T4 | `supabase-prepared-statements` | Supabase | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | 6543 = transaction mode |
| T5 | `quota-exceeded` | Cross-vendor | ✅ live | 2026-12-07 | ✅ | ✅ | ✅ | Billing boundary, not clock |

---

## 2. Content Gate Checklist

| # | Check |
|---|---|
| 1 | `<title>` under 60 chars |
| 2 | `<meta name="description">` 140–160 chars |
| 3 | JSON-LD `FAQPage` with `dateModified` |
| 4 | Hero: number, scope, `Last verified` |
| 5 | Full table by tier |
| 6 | Error shapes verbatim |
| 7 | Retry logic in code |
| 8 | One escape hatch |
| 9 | `{api}/data.json` matches visible numbers |
| 10 | Answer block under every `<h2>` |
| 11 | 8-question FAQ schema |
| 12 | IndexNow `urlList` updated |
| 13 | `<meta name="color-scheme" content="light dark">` |

---

## 3. Distribution Log

| Date | Channel | URL | Result |
|---|---|---|---|
| 2026-11-05 | Dev.to | i-built-a-cross-api-rate-limit-reference | 1 comment (Karolis) — TPM correction |
| 2026-11-05 | HN Show HN | — | ⛔ blocked, new-account gate |
| 2026-11-28 | GSC Performance | Nov 7–25 | 2,305 imp, 22 clicks, 0.95% CTR |
| 2026-11-28 | LibHunt | libhunt.com/r/theceiling | ✅ LIVE — DR 66 dofollow |
| 2026-11-30 | Indie Hackers | indiehackers.com/product/the-ceiling | ✅ LIVE — NOFOLLOW |
| 2026-12-02 | Dev.to | a-rate-limit-reference-got-0-95-ctr | ✅ published |
| 2026-12-06 | Dev.to | the-query-i-rank-1-for-is-a-copy-pasted-error-message | ✅ published — 4 comments |
| 2026-12-06 | Dev.to | the-429-that-waiting-doesnt-fix | ✅ published — **15 comments, highest engagement** |
| 2026-12-08 | Dev.to | Three invisible bugs I shipped this week | ✅ published |

---

## 4. Weekly Signals

| Week ending | Pages live | GSC impressions | GSC clicks | CTR | Perplexity citation? | External links |
|---|---|---|---|---|---|---|
| 2026-11-22 | 9 | 2,305 | 22 | 0.95% | N / N / N | 0 |
| 2026-11-28 | 10 | 2,305 | 22 | 0.95% | N / N / N | **1** |
| 2026-12-05 | 17 | 4,637 | 37 | 0.80% | N / N / N | **1** |
| 2026-12-08 | **24** | | | | | **1** |
| 2026-12-13 | | | | | | |
| **2027-02-06** | **Day 90** | **≥ 5,000?** | | | **any citation?** | **≥ 1?** |

**GSC baseline pull 2026-12-05:**
- Impressions growing (371/day Dec 1–3 vs 146/day Nov average) — CTR flat
- Top page by impressions: slack 1,280 · github 738 · stripe 661 · sendgrid 634 · **twilio 539 (0.19% CTR — smoking gun)**
- Device split: desktop 1.02% CTR · **mobile 0.29% CTR (3.5× gap)**
- Country split: **US 0.43% CTR · UK 2.83% (6.6× gap — site-name append)**

---

## 5. Sponsor Pipeline

**Gate:** 30 pages + one real traffic month. Currently 24/30.

| Company | Why them | Status |
|---|---|---|
| Svix | webhook infra | ⬜ pre-gate |
| Hookdeck | webhook relay | ⬜ pre-gate |
| Sentry | error monitoring | ⬜ pre-gate |
| Datadog | observability | ⬜ pre-gate |
| Postman | API tooling | ⬜ pre-gate |
| Kong | API gateway | ⬜ pre-gate |
| Apigee | API gateway | ⬜ pre-gate |
| ReadMe | API docs | ⬜ pre-gate |

---

## 6. Infrastructure Blockers

| Date | Issue | Permanent fix | Status |
|---|---|---|---|
| 2026-11-08 | GSC "Could not be read" — GitHub Pages bug | Custom domain Day 60 | ⚠️ active |
| 2026-11-08 | `robots2.txt` inert at project path | Custom domain Day 60 | ⚠️ active |
| 2026-11-11 | OG tags missing on sub-pages | Roll out next pass | ⚠️ active |
| 2026-12-03 | Bing crawl of github.io project path is slow | Custom domain Day 60 | ⚠️ active |
| 2026-12-04 | Bing "Title too long" warning archive-wide | Fix 9 remaining pages | ⚠️ active |
| 2026-12-05 | Mobile CTR 3.5× worse than desktop | Audit 8 remaining pages | ⚠️ pending |
| 2026-12-05 | US CTR 6.6× worse than UK | Custom domain Day 60 | ⚠️ active |
| 2026-12-07 | Mobile tables black on black | ✅ resolved via `color-scheme` + explicit colors | ✅ |
| 2026-12-07 | Logo invisible in dark mode | ✅ resolved via dual SVGs | ✅ |

---

## 7. Corrections Log

| Date | Page | Reported By | Verdict | Action |
|---|---|---|---|---|
| 2026-11-05 | openai.html | Karolis (Dev.to) | ✅ TPM gap | Reply accepted; token check added |
| 2026-12-05 | twilio.html first draft | Self | ❌ wrong hero number | Rewritten to match data.json |
| 2026-12-07 | index.html | Self | ❌ missing nav | Added `<nav>` |
| 2026-12-07 | style.css | Self | ❌ CSS background doesn't inherit `currentColor` | Dual SVGs |
| 2026-12-07 | style.css | Self | ❌ mobile forced dark mode broke tables | Added `color-scheme` + explicit colors |
| **2026-12-08** | **quota-exceeded.html** | **Max Kaya (Dev.to)** | **✅ SDK honors maxRetries; header-first check is cheaper** | **Updated page + `retry_after_header_present` in data.json** |

---

## 8. Monetization Gates

| Rung | Gate | Status |
|---|---|---|
| 1. Sponsored line | 30 pages + traffic month | ⬜ 24/30 |
| 2. Change alerts | 60 pages + change-detection | ⬜ |
| 3. MCP / API tier | 100 pages + prototype | ⬜ |
| 4. Data licensing | 12 months dated history | ⬜ |

**Frozen rule:** no newsletter, no cookie banner, no hero image, no "premium" tag.

---

## 9. Streak

| Week | Mon | Tue | Wed | Thu | Fri | Pages this week |
|---|---|---|---|---|---|---|
| Nov 9–15 | ✅ | ✅ | ✅ | ✅ | ⬜ | 7 |
| Nov 16–22 | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | 0 |
| Nov 23–29 | ⬜ | ⬜ | ⬜ | ⬜ | ✅ | 1 (Firestore) |
| Nov 30–Dec 6 | ⬜ | ⬜ | ✅ | ✅ | ✅ | 3 API + 4 trap + twilio rewrite |
| **Dec 7–13** | **✅** | **✅** | | | | **5 API (Firebase, Notion, Airtable, Shopify, Auth0) + 1 trap (quota-exceeded) + logo + table fix + Auth0 page + Max correction applied** |

**Honest note:** Dec 5–8 was the largest burst in history. It was driven by Dev.to comments and GSC diagnostic. Do not treat as new baseline. Next is AWS Lambda (19) at steady 1-page cadence.

---

## 10. Decisions (append-only — never delete)

| Date | Decision | Reason |
|---|---|---|
| 2026-11-05 | Archive free forever | Paywalling kills citation, ranking, trust |
| 2026-11-08 | Migrate to Cloudflare Pages at ~Day 60 | Zero crawler analytics on GitHub Pages |
| 2026-11-08 | Moat = provenance + freshness, not volume | AI can generate volume; it cannot keep dated lines honest |
| 2026-11-11 | Answer blocks under every `<h2>`, 8-question FAQ | Princeton/IIT-Delhi: up to 40% lift |
| 2026-11-11 | IndexNow via GitHub Action | Permanent automation |
| 2026-11-28 | Title rewrites: Stripe, Slack, GitHub | Trap-name 2.4% CTR vs 0.58% |
| 2026-11-28 | Viral mechanic = docs-led growth | 429 → search → land → fix → bookmark → return |
| 2026-12-02 | Dev.to second post: lesson, not launch | First post was announcement. This is data lesson. |
| 2026-12-05 | Trap pages are separate from API overviews | Panic queries ≠ category queries |
| 2026-12-05 | Trap-page hero must match data.json | The twilio case proved it |
| 2026-12-07 | Brand colors locked: Ink #0a0a0a, Paper #fafaf9, Accent #f59e0b | Consistency is the brand |
| 2026-12-07 | Dual SVG for dark mode | CSS background doesn't inherit currentColor |
| 2026-12-07 | Mobile tables need explicit `color`/`background` | Forced dark mode breaks inheritance |
| 2026-12-08 | Next API page is AWS Lambda (19) | Concurrency, not RPM |
| 2026-12-08 | Max Kaya correction applied | SDK honors maxRetries; header-first is cheaper |
| **2026-12-08** | **Dev.to promotion rule: 95:5 story-to-pitch ratio** | **The archive's credibility comes from not selling. Every post must teach something first.** |
| **2026-12-08** | **One Dev.to post per week, Tuesday/Wednesday 14:00–16:00 UTC** | **The algorithm rewards consistency over bursts. Two posts in one day cannibalize each other.** |
| **2026-12-08** | **No UTM parameters on any link from Dev.to** | **A developer seeing `?utm_source=devto` knows they are being tracked. The brand is "no tracking."** |
| **2026-12-08** | **Cross-post to Hashnode and Medium after 7 days** | **Same content, different audience. Canonical link back to Dev.to to avoid duplicate content penalties.** |

---

## 11. The Dev.to Promotion Engine — 10-Post Pipeline

**Rule:** Every post must teach something first. The archive link is the receipt, not the pitch. Target ratio: 95% story/lesson, 5% promotion.

**Cadence:** 1 post per week, Tuesday or Wednesday, 14:00–16:00 UTC.

### Phase 1 — Foundation (Dec 8–9)
- [ ] Add one-line "all trap pages referenced in this post live here: [link]" to the last 3 Dev.to posts
- [ ] Create Hashnode account
- [ ] Create Medium account
- [ ] Join `r/webdev`, `r/ExperiencedDevs`, `r/node`, `r/Backend`, `r/devops` (read only for 7 days)

### Phase 2 — Story Posts (Dec 9 – Jan 6)

| # | Title | Hook | Natural Link | Target Date |
|---|---|---|---|---|
| 1 | **I added a rate limiter to my own app. Then I hit everyone else's.** | Counterintuitive. The fix made things worse. | `auth0.html` + `notion.html` | Dec 9 |
| 2 | **Your retry wrapper is lying to you** | Accusatory. Breaks trust in existing tools. | `quota-exceeded.html` + `github-secondary-rate-limit.html` | Dec 16 |
| 3 | **The 429 that never clears: a field guide to permanent failures** | Fear trigger. Promises taxonomy. | `quota-exceeded.html` | Dec 23 |
| 4 | **I read 30 API rate limit docs so you don't have to** | Service framing. Humble. | Archive homepage | Dec 30 |

### Phase 3 — Data Posts (Jan 6 – Feb 3)

| # | Title | Hook | Natural Link | Target Date |
|---|---|---|---|---|
| 5 | **The header nobody reads (and why it's the only one that matters)** | Insider knowledge. | `stripe-lock-timeout.html` + `cloudflare.html` | Jan 6 |
| 6 | **What 30 API rate limits taught me about documentation** | Meta-lesson. Broad appeal. | Archive + `llms.txt` | Jan 13 |
| 7 | **I open-sourced my rate limit notes. Here's what happened.** | Social proof. | GitHub repo + `data.json` | Jan 20 |
| 8 | **The difference between a rate limit and a quota (and why it costs you hours)** | Educational. Specific cost. | `quota-exceeded.html` | Jan 27 |

### Phase 4 — Meta Posts (Feb 3 – Feb 10)

| # | Title | Hook | Natural Link | Target Date |
|---|---|---|---|---|
| 9 | **I built the reference I wished existed. Here are the first 18 pages.** | Direct but humble. | Archive homepage | Feb 3 |
| 10 | **The 3 things I check before debugging any API failure** | Actionable. | `github-secondary-rate-limit.html` + `supabase-prepared-statements.html` | Feb 10 |

### The Three-Line Hook Rule (every post must follow)

- **Line 1:** A specific, dated failure. *("Last Tuesday, a cron job in my app...")*
- **Line 2:** The wrong assumption. *("I assumed it was a rate limit.")*
- **Line 3:** The result. *("I waited 5 minutes. It never cleared.")*

If a post doesn't start with these three lines, it isn't ready to publish.

### Where to Promote Beyond Dev.to

| Channel | Format | Rule | When |
|---|---|---|---|
| **Reddit** | Comment only | No link drops. Answer questions. Only link when directly relevant. | Ongoing |
| **Hacker News** | Show HN | Read 3 threads/day for 7 days. Comment 2x. Retry Show HN Dec 15. | Dec 15 |
| **GitHub Discussions** | Comment only | Answer questions in vendor repos. | Ongoing |
| **Stack Overflow** | Answer only | Do not link. Answer with the principle. | Ongoing |
| **Twitter/X** | Thread | One thread per week. Link only in the last tweet. | Weekly |
| **LinkedIn** | Long post | Formal. Business impact. Include "free forever" line. | Bi-weekly |
| **Hashnode** | Cross-post | Republish every Dev.to post 7 days after. | Weekly |
| **Medium** | Cross-post | Same. Canonical link back to Dev.to. | Weekly |
| **Curated Newsletters** | Submission | JavaScript Weekly, Node Weekly, Bytes. Only "lesson" posts. | Bi-weekly |
| **Discord/Slack** | Comment only | Join 3 communities. Be a member 2 weeks before posting. | Feb onwards |
| **Product Hunt** | Launch | Wait until 24 pages. Prepare 6 assets. Launch Tuesday. | Feb 2027 |

### Metrics That Matter

| Metric | Where | Target by Feb 6 |
|---|---|---|
| Dev.to clicks to archive | GitHub Pages traffic | 500 cumulative |
| New comments with error strings | Dev.to posts | 5 (each one is a new trap page) |
| LLM citations | Perplexity weekly check | 1 |

**Kill condition:** If the Dev.to posts produce zero of these by Feb 6, the promotion engine is broken. Stop the channel. Focus on the archive itself.

---

## 12. The One-Sentence Strategic Summary

**The archive is the filing cabinet. Dev.to is the living room. You don't drag people into the filing cabinet — you invite them into the living room, tell them a war story, and say "oh, by the way, the file is in the cabinet over there." That is the only promotion that works for a free, no-signup, dated reference.**
