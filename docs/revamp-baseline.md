# Revamp baseline (2026-10-31, production commit 698dbde)

Every revamp phase is compared against these numbers.

## Lighthouse 12, mobile, local static build (`out/`)

The shop API is not reachable in this setup, so compare like with like: use the
same setup each time, not against the live-site runs below.

| Page | Perf | A11y | Best practices | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Home | 47 | 89 | 96 | 100 | 18.8 s | 470 ms | 0.005 | 3,625 KiB |
| Shop | 52 | 90 | 96 | 100 | 16.8 s | 440 ms | 0.005 | 3,625 KiB |
| Category (toys) | 54 | 90 | 96 | 100 | 15.4 s | 340 ms | 0.005 | 3,680 KiB |
| Checkout | 64 | 96 | 93 | 66* | 10.1 s | 380 ms | 0 | 1,539 KiB |

\* Checkout is deliberately `noindex`, which is what lowers its SEO score.

## After Phase 1, same setup (no gzip), for comparing with the table above

| Page | Perf | A11y | LCP | TBT | Weight |
|---|---|---|---|---|---|
| Home | 56 | 96 | 13.4 s | 250 ms | 2,881 KiB |
| Shop | 60 | 94 | 10.6 s | 210 ms | 2,688 KiB |
| Category (toys) | 57 | 94 | 12.3 s | 230 ms | 2,823 KiB |
| Checkout | 62 | 100 | 8.1 s | 450 ms | 1,113 KiB |

## Phase 1 final: the reference for later phases (test server now gzips)

| Page | Perf | A11y | Best practices | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Home | 60 | 100 | 96 | 100 | 7.7 s | 390 ms | 0.005 | 1,890 KiB |
| Shop | 49 | 100 | 96 | 100 | 6.1 s | 950 ms | 0 | 1,740 KiB |
| Category (toys) | 64 | 100 | 96 | 100 | 7.2 s | 330 ms | 0.005 | 1,895 KiB |
| Checkout | 78 | 100 | 96 | 66* | 4.8 s | 240 ms | 0 | 563 KiB |

These are single runs and vary between runs. Each local run also includes about
350 KiB of 404 pages from the API calls, and best practices loses its points to
the same 404s. Home's measured LCP was 2.0 s against the simulated 7.7 s.

Next performance target: the home HTML is 523 KiB raw (50 KiB gzipped), mostly
serialized product data, and costs about 1 s of style and layout. Trim it when
the product card is rebuilt.

## After Phase 2, same setup as Phase 1 final

| Page | Perf | A11y | Best practices | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Home | 62 | 100 | 96 | 100 | 7.7 s | 340 ms | 0.005 | 1,847 KiB |
| Shop | 67 | 100 | 96 | 100 | 6.3 s | 310 ms | 0.005 | 1,816 KiB |
| Category (toys) | 67 | 100 | 96 | 100 | 6.2 s | 320 ms | 0.005 | 1,791 KiB |
| Checkout | 75 | 100 | 96 | 66* | 5.0 s | 290 ms | 0 | 595 KiB |

Home HTML went from 522 KB to 333 KB raw after trimming the card payload.

## After Phase 3, same setup, machine otherwise idle

| Page | Perf | A11y | Best practices | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Home (run 1) | 53 | 100 | 96 | 100 | 6.7 s | 560 ms | 0 | 1,673 KiB |
| Home (run 2) | 44 | 100 | 96 | 100 | 7.0 s | 1,000 ms | 0 | 1,673 KiB |
| Shop | 58 | 100 | 96 | 100 | 7.3 s | 550 ms | 0.005 | 1,817 KiB |
| Category (toys) | 63 | 100 | 96 | 100 | 6.9 s | 380 ms | 0.005 | 1,792 KiB |
| Checkout | 74 | 100 | 96 | 66* | 5.1 s | 310 ms | 0 | 595 KiB |

TBT on identical builds has ranged from 300 ms to 1,000 ms, so one run cannot show
a small change. Compare medians of at least three runs from here on. Home's
measured LCP was about 2.4 s against the simulated 7 s.

## Performance pass: median of 3 runs (`npm run lh`), the reference from here on

The test server now answers `/wp/` calls with a short 404 instead of the full 404
page, so these numbers cannot be compared with the tables above.

| Page | Perf before | Perf after | LCP before | LCP after | TBT before | TBT after | Weight before | Weight after |
|---|---|---|---|---|---|---|---|---|
| Home | 73 | 74 | 4.3 s | 4.5 s | 377 ms | 268 ms | 1,268 KiB | 845 KiB |
| Shop | 68 | 67 | 5.2 s | 5.3 s | 384 ms | 421 ms | 1,469 KiB | 1,000 KiB |
| Category (toys) | 69 | 82 | 5.3 s | 4.1 s | 321 ms | 179 ms | 1,444 KiB | 996 KiB |
| Checkout | 85 | 80 | 3.5 s | 3.6 s | 267 ms | 403 ms | 306 KiB | 304 KiB |

A11y stays 100 and SEO 100, apart from noindex checkout at 66. The 90 target was
not reached. Checkout barely changed in code, so its drop is run-to-run noise, and
the same goes for score moves of a few points elsewhere. Weight is the reliable gain.

Home CLS is 0.038: the h1 takes three lines in the fallback font and two in Baloo.
Reserving three lines leaves a visible gap, and 0.038 is well inside "good", so it stays.

What is left: 127 KB gzipped of React and Next runtime on every page, a 36 KB home
document that repeats its products as flight data, and about 210 KB of fonts (Baloo's
Bengali file alone is 88 KB, and it is variable, so dropping weights saves nothing).
Home's measured LCP is 1.3 s against the simulated 4.5 s.

Trade-off: offscreen cards start loading images later, so on a slow connection a fast
scroll can show the card's tinted panel for a moment before the photo arrives.

## After all phases: median of 3 runs, same setup as the performance pass

| Page | Perf | A11y | SEO | FCP | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Home (12 products) | 74 | 100 | 100 | 2.6 s | 4.5 s | 294 ms | 0.038 | 870 KiB |
| Shop | 76 | 100 | 100 | 2.3 s | 4.5 s | 378 ms | 0.005 | 1,001 KiB |
| Category (toys) | 78 | 100 | 100 | 2.3 s | 3.9 s | 295 ms | 0.020 | 997 KiB |
| Checkout | 78 | 100 | 66* | 2.3 s | 3.9 s | 319 ms | 0 | 433 KiB |

Home alone measured 78 with 91 ms TBT right after the 12-product change. Blocking
time swings this much between runs on the same page, so read small moves as noise.

Checkout did get worse: the Bangla heading pulls in the Bengali fonts, adding about
130 KiB and moving FCP from 1.5 s to 2.3 s for someone landing there directly. Most
shoppers arrive from another page with those fonts already cached.

## Lighthouse 12, mobile, live gedushop.com

| Page | Perf | A11y | Best practices | SEO | LCP | TBT | CLS | Weight |
|---|---|---|---|---|---|---|---|---|
| Category (toys) | 41 | 91 | 93 | 92 | 11.3 s | 420 ms | 0.255 | 2,211 KiB |
| Product | 71 | 92 | 93 | 92 | 6.0 s | 280 ms | 0.05 | 766 KiB |
| Checkout | 81 | 96 | 89 | 58* | 4.3 s | 210 ms | 0 | 548 KiB |

Live home and shop did not finish (`NO_FCP`, then `NO_NAVSTART`), in two attempts.

## Findings to act on

- Automatic `<Link>` prefetching costs 745-850 KiB on catalog pages (20-23 payloads).
- Catalog LCP is a product or banner image. WordPress srcset is already in use,
  and `images.unoptimized` stays because the export has no image optimizer.
- Checkout LCP is text, with 94% of the time in render delay, so fonts and JS.
- Live SEO loses points to `Content-Signal` in robots.txt. It comes from
  Cloudflare's managed robots.txt setting, not from this repo.
- Failing a11y audits: color-contrast, heading-order, link-name.

## GA4, Oct 3-30 2026

103 active users and 206 sessions, heavily undercounted: GA loads only after
opt-in consent. No key events, no revenue: no ecommerce events are sent to GA,
only to Meta Pixel.

- Device: 59% desktop, 41% mobile. Desktop looks inflated (2000x2000 is the top
  resolution, Windows 57 users); design stays mobile-first.
- Channels: organic search 30%, organic social 30%, paid social 14%, referral
  14%, direct 8%. Organic social engagement is low at 21%, against 69% for search.
- Top pages: home, shop, combo offers, two magnetic-toy product pages, checkout.

## After the fonts, voice and skeleton round, Nov 1 2026

Lighthouse mobile, `npm run lh`, local static server against the live shop, local dev server also running:

| Page | Perf (3 runs) | A11y | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 82 / 80 / 82 | 100 | 100 | 2.0s | 4.0s | 211ms | 0.053 |
| Shop | 72 / 71 / 72 | 100 | 100 | 2.0s | 4.4s | 405ms | 0.053 |
| Category | 71 / 81 / 71 | 100 | 100 | 2.0s | 4.8s | 355ms | 0.053 |
| Checkout | 75 / 82 / 82 | 100 | 66 | 2.0s | 3.8s | 278ms | 0.000 |

Checkout's SEO score is low on purpose: the page is noindex. The target of 90 for performance is still not met.

Do not add loading.tsx: under static export it puts the skeleton in the HTML and hides the real page behind a script. RouteTransition shows skeletons on tap instead.

## After the /en routes and font preload round, Nov 1 2026

Lighthouse mobile, `npm run lh`, local static server against the live shop, local dev server also running:

| Page | Perf (3 runs) | A11y | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 77 / 78 / 66 | 100 | 100 | 1.7s | 4.4s | 286ms | 0.000 |
| Shop | 73 / 63 / 65 | 100 | 100 | 1.6s | 5.3s | 463ms | 0.000 |
| Category | 73 / 69 / 71 | 100 | 100 | 1.6s | 5.3s | 299ms | 0.000 |
| Checkout | 80 / 81 / 84 | 100 | 66 | 1.6s | 4.0s | 267ms | 0.000 |

The target of 90 for performance is still not met. What holds it back is main-thread work under simulated CPU throttling: React and the router are about 130 KB gzipped, and shop and category also wait on product images from WordPress. English pages were not measured separately.

## After trimming card images, Nov 1 2026

Same setup. English pages measured for the first time:

| Page | Perf (3 runs) | A11y | SEO | FCP | LCP | TBT | CLS | KiB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 71 / 79 / 77 | 100 | 100 | 1.7s | 4.5s | 226ms | 0.000 | 599 |
| Shop | 68 / 73 / 71 | 100 | 100 | 1.6s | 4.4s | 431ms | 0.000 | 706 |
| Category | 73 / 77 / 79 | 100 | 100 | 1.6s | 4.1s | 269ms | 0.000 | 695 |
| Checkout | 80 / 82 / 80 | 100 | 66 | 1.6s | 4.1s | 275ms | 0.000 | 385 |
| Home, English | 77 / 78 / 74 | 100 | 100 | 2.0s | 4.1s | 266ms | 0.000 | 598 |
| Shop, English | 72 / 71 / 71 | 100 | 100 | 2.0s | 4.4s | 364ms | 0.000 | 705 |

The target of 90 is still not met. These are local numbers; measure the live site after deploying.
