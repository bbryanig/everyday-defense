# Site speed and responsive review — 2026-11-23

## Visitor baseline

Published-app visitor measurements for the preceding seven days, collapsed to one peak per metric series before calculating p75:

| Page | Metric | Readings | p75 | Good rate | Google good threshold |
| --- | --- | ---: | ---: | ---: | ---: |
| / | LCP | 202 | 2.411 s | 76.7% | <= 2.5 s |
| / | FCP | 349 | 1.840 s | 72.5% | <= 1.8 s |
| / | INP | 46 | 96 ms | 95.7% | <= 200 ms |
| / | CLS | 512 | 0 | 98.8% | <= 0.1 |
| /app | LCP | 40 | 3.379 s | 57.5% | <= 2.5 s |
| /app | FCP | 40 | 1.246 s | 95.0% | <= 1.8 s |
| /app | INP | 29 | 216 ms | 72.4% | <= 200 ms |
| /app | CLS | 444 | 0 | 99.3% | <= 0.1 |

Member INP has fewer than 30 readings: insufficient data to classify. Member home paints quickly but its main image arrives later; prioritize that image during verified access loading, rather than bypassing access checks. This is a baseline, not a measured post-change gain.

## Changes

- Load Google Translate only when the detected/saved language is not English; preserve four manual options and browser Auto reset.
- Keep one observer/widget lifecycle across SPA navigation. Apply on widget readiness, route changes and actual delayed content, not fixed repeated full-page passes.
- Ignore translator-generated mutations and allow its asynchronous initialization to settle before commanding selection.
- Merge modal visibility and translation observation; include navigation and portalled dialogs.
- Use optimized WebP derivatives, retaining original assets. The member logo drops from 368,704 to 36,530 bytes; previews/testimonials are substantially smaller.
- Preload the leaf page's main image, including member-home artwork while access is verified. Offer pages use a single prioritized image instead of separate mobile/desktop copies.
- Wrap long translated words, constrain grid tracks and resource tables, reserve space beneath the fixed language selector, and use mobile-friendly input sizing.
- Keep sales copy, prices, approved purchases, access verification, photo assignments and Hotmart tracking/payment integration unchanged.

## Verification

- Automated suite: translation lifecycle, delayed content, Auto reset, modal hiding, navigation, English script omission and no idle repeated passes; existing access/pricing/content tests included.
- Chromium: 16 public/member pages at 320, 390, 768 and 1366 CSS pixels, 64 checks, no horizontal document overflow after fixes. Category strips intentionally scroll inside their own container.
- Existing approved customer opens coach home, library, videos, plans, resources, weekly plan, student progress, rewards, favorites and branding. No purchases or access grants were changed.
- Expansion popup opens and hides the language selector; closing restores it at all four widths.
- Visually inspected mobile offer image/title, member home, desktop library and final offer. Shared image renders with preserved mobile/desktop ordering.
- Every content route has its own title, description, Open Graph title/description, type and Twitter card. Absolute activity/final-offer cover images are used for matching image tags.

## Limitations

Google Translate initialized in the browser but redirected translation requests to `google.com/sorry/index` (sandbox anti-bot/ORB blocking). Actual translated output and translation latency could not be certified in this run. External Utmify tracking requests to the local tracking service fail in the sandbox; tracking was preserved. The live-site speed improvement requires publication and fresh visitor p75 measurements. No 100% speed/browser/translation guarantee is claimed; real Hotmart one-click purchase confirmation was not exercised.