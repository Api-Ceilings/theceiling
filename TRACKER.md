# The Ceiling — Operating Tracker

**Rule:** archive stays free forever. Revenue sits beside it, never inside it.
**Cadence:** 1 page per night, 5 nights/week.
**Ritual:** the streak counter is the only metric that matters at 11pm.

---

## 1. Page Ledger

| # | API | Slug | Status | HTML date | data.json | Home row | Sitemap | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | OpenAI | `openai` | ✅ live | 2026-11-04 | ✅ | ✅ | ⚠️ manual | 503 + ramp rule |
| 2 | Anthropic | `anthropic` | ✅ live | 2026-11-08 | ✅ | ✅ | ⚠️ manual | spend-cap 429; mobile fix applied |
| 3 | Stripe | `stripe` | ✅ live | 2026-11-09 | ✅ | ✅ | ⚠️ manual | Title 46 chars |
| 4 | GitHub | `github` | ✅ live | 2026-11-10 | ✅ | ✅ | ⚠️ manual | 403 = permission OR rate limit |
| 5 | AWS S3 | `aws-s3` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | 503 SlowDown no Retry-After |
| 6 | Twilio | `twilio` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | Five 429 codes, one retry · **0.16% CTR at pos 8.75 — rewrite did not fix it** |
| 7 | Slack | `slack` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | 1 method 3,300× slower · **1,526 imp, worst CTR at scale** |
| 8 | Discord | `discord` | ✅ live | 2026-11-11 | ✅ | ✅ | ⚠️ manual | 429 funds the ban |
| 9 | SendGrid | `sendgrid` | ✅ live | 2026-11-12 | ✅ | ✅ | ⚠️ manual | IP warm-up · **1.74% CTR — best on site** |
| 10 | Firestore | `firestore` | ✅ live | 2026-11-28 | ✅ | ✅ | ⚠️ manual | RESOURCE_EXHAUSTED 2 meanings |
| 11 | Vercel | `vercel` | ✅ live | 2026-12-03 | ✅ | ✅ | ⚠️ manual | ~150 named limits |
| 12 | Supabase | `supabase` | ✅ live | 2026-12-04 | ✅ | ✅ | ⚠️ manual | 6543 breaks prepared statements |
| 13 | Cloudflare | `cloudflare` | ✅ live | 2026-12-05 | ✅ | ✅ | ⚠️ manual | 5-min penalty box |
| 14 | Firebase | `firebase` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | Spark caps at 100 · **pos 7.3, 60 imp, 0 clicks** |
| 15 | Notion | `notion` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | 180/60s fixed window |
| 16 | Airtable | `airtable` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | No Retry-After header |
| 17 | Shopify | `shopify` | ✅ live | 2026-12-06 | ✅ | ✅ | ⚠️ manual | 40-request bucket |
| 18 | Auth0 | `auth0` | ✅ live | 2026-12-08 | ✅ | ✅ | ⚠️ manual | Burst 2, sustained 993 remaining |
| 19 | AWS Lambda | `aws-lambda` | ✅ live | 2026-12-08 | ✅ | ✅ | ⚠️ manual | 1,000 concurrency, not 10,000 RPM |
| 20 | MongoDB Atlas | `mongodb-atlas` | ✅ live | 2026-12-08 | ✅ | ✅ | ⚠️ manual | 10 vs 10,000 per endpoint set |
| 21 | Algolia | `algolia` | ⬜ | — | ⬜ | ⬜ | ⬜ | **next** |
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

| # | Trap page | Parent API | Status | HTML date | data.json | Home row | Sitemap | The trap | Imp / Clicks / Pos |
|---|---|---|---|---|---|---|---|---|---|
| T1 | `github-secondary-rate-limit` | GitHub | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | Secondary = concurrency | 61 / 0 / 9.18 |
| T2 | `stripe-lock-timeout` | Stripe | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | Missing header = lock timeout | 4 / 0 / 6.0 |
| T3 | `cloudflare-mitigation-timeout` | Cloudflare | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | 5-min penalty box | 6 / 0 / 23.67 |
| T4 | `supabase-prepared-statements` | Supabase | ✅ live | 2026-12-05 | ✅ | ✅ | ✅ | 6543 = transaction mode | 23 / 0 / 7.87 |
| T5 | `quota-exceeded` | Cross-vendor | ✅ live | 2026-12-07 | ✅ | ✅ | ✅ | Billing boundary, not clock | new |
| T6 | `concurrency-cap-retries` | Cross-vendor | ✅ live | 2026-12-09 | ✅ | ✅ | ✅ | Retries hold the slot; lower parallelism | new |

**Total trap-page impressions: 94. Total trap-page clicks: 0.** This is the diagnostic to watch — see Section 4 for the kill condition at 2027-01-15.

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

**Mobile table rule (2026-12-09):** every page created **after** `assets/style.css` exists must NOT have an inline `<style>` block that defines `:root{--ink:...}` without a `@media (prefers-color-scheme: dark)` counterpart. The 12 pages with inline styles were the source of the black-on-black table bug. New pages use the shared stylesheet only. If a legacy page needs to be rebuilt, wrap `:root` in `@media` blocks and replace `background:#faf8f5`, `#f6f6f6`, `#f8f8f8` with `var(--accent-soft)` and `var(--code-bg)`.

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
| 2026-12-06 | Dev.to | the-429-that-waiting-doesnt-fix | ✅ published — **16 comments, highest engagement** |
| 2026-12-08 | Dev.to | Three invisible bugs I shipped this week | ✅ published |
| 2026-12-09 | GSC Performance | Last 30 days | 5,986 imp, 41 clicks, **0.68% CTR** |
| **2026-12-09** | **GSC diagnostic** | **Device + country + trap-page pull** | **Full diagnostic in Section 4** |
| **2026-12-09** | **Page update** | **anthropic.html mobile fix** | **Inline `:root` wrapped in `@media`; verified readable** |

---

## 4. Weekly Signals

| Week ending | Pages live | GSC impressions | GSC clicks | CTR | Perplexity citation? | External links |
|---|---|---|---|---|---|---|
| 2026-11-22 | 9 | 2,305 | 22 | 0.95% | N / N / N | 0 |
| 2026-11-28 | 10 | 2,305 | 22 | 0.95% | N / N / N | **1** |
| 2026-12-05 | 17 | 4,637 | 37 | 0.80% | N / N / N | **1** |
| 2026-12-08 | 24 | | | | | **1** |
| **2026-12-09** | **26** (20 API + 6 trap) | **5,986** (Nov 7 – Dec 7) | **41** | **0.68%** | N / N / N | **1** |
| 2026-12-13 | | | | | | |
| 2026-12-20 | | | | | | |
| 2026-12-27 | | | | | | |
| **2027-02-06** | **Day 90** | **≥ 5,000?** | | | **any citation?** | **≥ 1?** |

### GSC diagnostic 2026-12-09 (Nov 7 – Dec 7, 30 days)

**Headline:** CTR dropped from 0.79% (Nov 7–30) to 0.53% (Dec 1–7), while impressions grew from 3,523 over 24 days to 2,463 over 7 days (~370/day vs ~122/day). The title rewrites landed between these two windows.

**Device gap — the biggest single problem:**
- Desktop: 3,932 imp / 37 clicks / **0.94%** / pos 8.39
- Mobile: 2,050 imp / 4 clicks / **0.20%** / pos 15.49
- Mobile CTR is **4.7× worse** than desktop. Mobile position is 7 points worse. The `color-scheme` fix landed Dec 7 — watch next pull for the mobile effect. If mobile position doesn't move, site-name append is the cause, not CSS.

**Country gap:**
- US: 2,816 imp / 11 clicks / **0.39%** / pos 9.31
- UK: 252 imp / 8 clicks / **3.17%** / pos 7.43
- **8× CTR gap** at a 2-position difference. Site-name append ("GitHub Pages documentation") is the strongest hypothesis. Day 60 custom domain is the test.

**Page-level outliers:**
- `sendgrid.html`: **1.74%** CTR at pos 8.16 — best on site
- `slack.html`: 0.59% CTR at pos 8.44 — 1,526 imp, worst at scale
- **`twilio.html`: 0.16% CTR at pos 8.75 — 611 imp, 1 click. Trap-name rewrite did not fix it.**
- `firebase.html`: **0 clicks at pos 7.3** (60 imp). Position earned, clicks not.
- `cloudflare.html`: 0 clicks at pos 9.72 (46 imp).

**Trap pages:**
- github-secondary-rate-limit: 61 imp / 0 clicks / pos 9.18
- supabase-prepared-statements: 23 imp / 0 clicks / pos 7.87
- cloudflare-mitigation-timeout: 6 imp / 0 clicks / pos 23.67
- stripe-lock-timeout: 4 imp / 0 clicks / pos 6.0
- **All 6 trap pages combined: 94 impressions, 0 clicks.**

**Query wins (the panic surface is real):**
- `github too many requests you have exceeded a secondary rate limit.` — **pos 1.0**, 1 imp
- `too many requests you have exceeded a secondary rate limit. github` — **pos 2.0**
- `github api rate limits 2026` — **pos 2.0**
- `github 429` — **pos 3.0**
- `sendgrid api rate limit` — **9.09% CTR**, pos 7.64
- `slack api rate limits` — 2.38% CTR, pos 6.62

**Query losses (the category surface is closed):**
- `stripe rate limits` — 67 imp, **0 clicks**, pos 7.28
- `s3 rate limits` — 33 imp, 0 clicks, pos 11.45
- `stripe api rate limits` — 32 imp, 0 clicks, pos 6.28
- `slack api limits` — 30 imp, 0 clicks, pos 10.3

**New queries worth naming:**
- `firebase spark limits` — pos 3.67, 3 imp, 0 clicks
- `when does firebase quota reset` — pos 10, 1 imp
- `how long does cloudflare rate limit last` — pos 7, 1 imp
- `notion query limit` — pos 11, 1 imp

**Honest caveat:** 41 clicks over 30 days is a small sample. The 0.79% → 0.53% drop is 15 clicks → 13 clicks in a 7-day window. Treat every number as directional until the Dec 1–14 sample closes.

### Kill conditions (new, dated)

- **2027-01-15:** if trap-page CTR is still 0% across all 6 pages (~94 imp), merge trap pages back into API pages and stop building them. The strategy is failing.
- **2027-01-15:** if mobile CTR is still ~0.20% after the Dec 7 `color-scheme` fix, the CSS fix did not cause the gap. Site-name append is confirmed as the cause. Day 60 custom domain becomes the only remaining lever.
- **2027-02-06:** Day 90 kill check unchanged — 5,000 organic, any citation, ≥1 external link.

---

## 5. Sponsor Pipeline

**Gate:** 30 pages + one real traffic month. Currently **26/30** after MongoDB Atlas and concurrency-cap-retries.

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
| 2026-12-05 | Mobile CTR 4.7× worse than desktop | `color-scheme` fix landed Dec 7 — watch next pull | ⚠️ monitoring |
| 2026-12-05 | US CTR 8× worse than UK | Custom domain Day 60 | ⚠️ active |
| 2026-12-07 | Mobile tables black on black | ✅ resolved via `color-scheme` + explicit colors | ✅ |
| 2026-12-07 | Logo invisible in dark mode | ✅ resolved via dual SVGs | ✅ |
| **2026-12-09** | **11 legacy pages still have inline `:root{--ink:#111}` without dark counterpart** | **Workflow `table-visibility-fix.yml` handles the fix; run again if a page shows black tables** | ⚠️ monitoring |

---

## 7. Corrections Log

| Date | Page | Reported By | Verdict | Action |
|---|---|---|---|---|
| 2026-11-05 | openai.html | Karolis (Dev.to) | ✅ TPM gap | Reply accepted; token check added |
| 2026-12-05 | twilio.html first draft | Self | ❌ wrong hero number | Rewritten to match data.json |
| 2026-12-07 | index.html | Self | ❌ missing nav | Added `<nav>` |
| 2026-12-07 | style.css | Self | ❌ CSS background doesn't inherit `currentColor` | Dual SVGs |
| 2026-12-07 | style.css | Self | ❌ mobile forced dark mode broke tables | Added `color-scheme` + explicit colors |
| 2026-12-08 | quota-exceeded.html | Max Kaya (Dev.to) | ✅ SDK honors maxRetries; header-first is cheaper | Updated page + `retry_after_header_present` in data.json |
| **2026-12-09** | **anthropic.html** | **Self (mobile test)** | **❌ inline `:root{--ink:#111}` had no dark-mode counterpart** | **Wrapped in `@media (prefers-color-scheme)`; replaced hardcoded backgrounds with variables** |
| **2026-12-09** | **concurrency-cap-retries.html** | **Kevin Hall (Dev.to)** | **New page — concurrency cap is not a rate limit** | **Built with semaphore code fix; cross-vendor table** |

---

## 8. Monetization Gates

| Rung | Gate | Status |
|---|---|---|
| 1. Sponsored line | 30 pages + traffic month | ⬜ **26/30** |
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
| Dec 7–13 | ✅ | ✅ | ✅ | | | 3 API (Auth0, AWS Lambda, MongoDB Atlas) + 1 trap (concurrency-cap-retries) + anthropic mobile fix |

**Honest note:** Dec 5–9 was the largest burst in history. It was driven by Dev.to comments (Max Kaya, Kevin Hall) and GSC diagnostic. Do not treat as new baseline. Next is Algolia (21) at steady 1-page cadence.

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
| 2026-12-08 | Dev.to promotion rule: 95:5 story-to-pitch ratio | The archive's credibility comes from not selling |
| 2026-12-08 | One Dev.to post per week, Tuesday/Wednesday 14:00–16:00 UTC | Algorithm rewards consistency; bursts cannibalize |
| 2026-12-08 | No UTM parameters on any link from Dev.to | A developer seeing `?utm_source=devto` knows they're tracked |
| 2026-12-08 | Cross-post to Hashnode and Medium after 7 days | Same content, different audience; canonical link back |
| **2026-12-09** | **New pages use `assets/style.css` only — no inline `<style>` blocks with `:root`** | **Inline `:root` broke 12 legacy pages on mobile dark mode** |
| **2026-12-09** | **Concurrency cap is a separate trap page (T6), not merged into API pages** | **Kevin Hall (Dev.to) named the exact failure mode — retries hold the slot. Four vendors share the shape.** |
| **2026-12-09** | **Trap-page kill condition: 2027-01-15 if CTR still 0%** | **94 impressions, 0 clicks across 6 pages. If it hasn't moved by Jan 15, merge back** |
| **2026-12-09** | **Mobile CTR is the priority — not category query wins** | **Mobile 0.20% vs desktop 0.94% is 4.7× gap. Fixing mobile is worth more clicks than any new page** |

---

## 11. The Dev.to Post Pipeline — GSC-anchored

**Rule:** Every post must teach something first. The archive link is the receipt, not the pitch. Target ratio: 95% story/lesson, 5% promotion. Every post opens with the Three-Line Hook (specific failure → wrong assumption → result).

**Cadence:** 1 post per week, Tuesday or Wednesday, 14:00–16:00 UTC.

**Every title is anchored to a specific number in the 2026-12-09 GSC export.** Before publishing, verify the number is still true. A stale number in a title is the one thing this archive cannot afford.

### Phase 1 — CTR and the title contradiction (Dec 10–25)

| # | Title | GSC anchor | Target |
|---|---|---|---|
| 1 | **My CTR dropped 33% after I published a post about how title rewrites help** | 0.79% Nov → 0.53% Dec | Dec 10–11 |
| 2 | **The page I almost didn't publish has the highest CTR on the site** | sendgrid.html 1.74% | Dec 17–18 |
| 3 | **My #1 ranked query has one impression and zero clicks. It's been a month.** | `github too many requests...` pos 1.0 | Dec 24–25 |

### Phase 2 — The device and country gaps (Dec 31 – Jan 15)

| # | Title | GSC anchor | Target |
|---|---|---|---|
| 4 | **Mobile sends me 2,050 impressions and 4 clicks. Desktop sends 3,932 and 37.** | 0.20% vs 0.94% | Dec 31 – Jan 1 |
| 5 | **The US clicks my site 0.39% of the time. The UK clicks it 3.17%.** | 2,816 US / 252 UK | Jan 7–8 |
| 6 | **Google shows a different site name in the US than in the UK** | Mechanism behind #5 | Jan 14–15 |

### Phase 3 — The trap-page zero and the title-quality gap (Jan 21–29)

| # | Title | GSC anchor | Target |
|---|---|---|---|
| 7 | **My trap pages have 94 impressions and 0 clicks. I'm keeping them anyway.** | 6 trap pages, 0 clicks combined | Jan 21–22 |
| 8 | **SendGrid is position 8. Twilio is position 8.75. Their CTR differs by 11×.** | 1.74% vs 0.16% | Jan 28–29 |

### Phase 4 — The concentration problem (Feb 4–12)

| # | Title | GSC anchor | Target |
|---|---|---|---|
| 9 | **I'm at position 7.3 for "firebase spark limits." 60 impressions. 0 clicks.** | firebase.html 7.3 / 60 / 0 | Feb 4–5 |
| 10 | **22 of my 41 clicks come from two pages** | sendgrid 13 + slack 9 = 22 of 41 | Feb 11–12 |

### Rules that apply to every post

- **Every number in the title must still be true at publication.** If the number moved, update the title or delay. A stale number is worse than no post.
- **Every post must include a version of "n is small, take this with a grain of salt."** 41 clicks cannot support a strong claim, and a commenter will catch it.
- **Every post must open with the Three-Line Hook.**
- **Every post must close with a specific ask.** "What does your GSC device split look like" beats "let me know what you think."
- **Never publish two posts in the same week.**
- **Never publish a post that contradicts a previous post without naming the contradiction.** Post #1 is the correction to the Dec 2 title-rewrite post. Say so out loud.

### Where to promote beyond Dev.to

| Channel | Format | Rule | When |
|---|---|---|---|
| Reddit | Comment only | No link drops. Answer questions. Only link when directly relevant. | Ongoing |
| Hacker News | Show HN | Read 3 threads/day for 7 days. Comment 2x. Retry Show HN. | TBD |
| GitHub Discussions | Comment only | Answer questions in vendor repos. | Ongoing |
| Stack Overflow | Answer only | Do not link. Answer with the principle. | Ongoing |
| Twitter/X | Thread | One thread per week. Link only in the last tweet. | Weekly |
| LinkedIn | Long post | Formal. Business impact. Include "free forever" line. | Bi-weekly |
| Hashnode | Cross-post | Republish every Dev.to post 7 days after. | Weekly |
| Medium | Cross-post | Same. Canonical link back to Dev.to. | Weekly |
| Curated Newsletters | Submission | JavaScript Weekly, Node Weekly, Bytes. Only "lesson" posts. | Bi-weekly |
| Product Hunt | Launch | Wait until 30 pages. Prepare 6 assets. Launch Tuesday. | Mar 2027 |

### Signals to track against this pipeline

| Metric | Baseline (2026-12-09) | Target (2027-02-06) |
|---|---|---|
| Dev.to clicks to archive | 0 (no tracking installed) | 200 cumulative |
| New comments with error strings | 3 from Dec 6 thread | 5 more |
| Trap-page CTR | 0% across 94 impressions | ≥ 0.5% on github-secondary |
| Mobile CTR | 0.20% | ≥ 0.6% |
| US CTR | 0.39% | ≥ 0.7% |

---

## 12. The One-Sentence Strategic Summary

**The archive is the filing cabinet. Dev.to is the living room. You don't drag people into the filing cabinet — you invite them into the living room, tell them a war story, and say "oh, by the way, the file is in the cabinet over there." Every post in this pipeline is anchored to a number a reader can verify. Every number in a title must still be true when the post goes live. The mobile CTR gap (0.20% vs 0.94%) is now the biggest single lever — bigger than any new page — and the trap-page strategy has a dated kill condition: if 0% CTR holds through Jan 15, merge them back.**
