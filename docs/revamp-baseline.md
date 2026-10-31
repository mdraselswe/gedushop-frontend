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
- Live SEO loses points to `Content-Signal` in robots.txt, which is not in this
  repo's `robots.ts` output as far as checked; it looks injected at the edge.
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
