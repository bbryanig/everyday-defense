# PRACTICAL SELF-DEFENSE conversion roadmap

## Implemented in conversion branch
- [x] Product identity: PRACTICAL SELF-DEFENSE; no The Training Method branding in the customer-facing page.
- [x] Balanced inventory: 360 activities total; 45 in each of 8 collections.
- [x] Audience balance: 120 Adults / Men, 120 Women, 120 Kids ages 6–12.
- [x] Plan balance: Basic 240 activities (80 per audience); Premium 360 (120 per audience).
- [x] Three programs: Adult 8 weeks, Women 4 weeks, Kids 6 weeks.
- [x] 54 lesson records with objectives, explanations, examples, guided activities, safety notes and three knowledge-check questions.
- [x] Three Premium bonus resources.
- [x] 360 activity-specific image briefs in docs/ACTIVITY-IMAGE-PRODUCTION-MANIFEST.csv.
- [x] 360 image records with url=null; no activity image was invented or attached.
- [x] Public sales page rewritten for PRACTICAL SELF-DEFENSE using the supplied product asset manifests.
- [x] New page removes Kickboxing copy, old prices and old checkout destinations.
- [x] Guarantee block is conditional and not advertised until terms are configured.
- [x] Lesson video status is explicitly not-produced until real footage is supplied.

## Pending / blocked
- [x] Populate the sales-page review section with three owner-confirmed reviews, shortened for clarity without invented techniques, identities or results.
- [ ] Owner to generate, inspect and supply 360 activity images using the CSV manifest.
- [ ] Owner to provide approved instructor-recorded videos and qualified review for any physical demonstrations.
- [ ] Configure new Basic/Premium Hotmart product IDs, webhook mapping, checkout URLs and offer prices.
- [ ] Confirm refund terms, support contact and access-duration wording.
- [ ] Confirm the customer-facing license and downloadable/printable rights.
- [x] Add server-backed member progress functions, account-scoped local cache, migration SQL and token-protected mobile progress endpoints.
- [x] Apply the existing member_progress migration in Lovable Cloud.
- [ ] Verify progress sync with a real approved test account.
- [ ] Build and test native iOS and Android apps using Lovable's native mobile workflow; no native build is claimed in this branch.
- [ ] Run install, lint, tests and production build in the connected Lovable environment; not run from this GitHub-only execution.
- [ ] Validate supplied marketing image files visually in the Lovable preview before release.
- [ ] Verify buyer access end-to-end against approved new Hotmart test purchases.

Do not mark pending work complete without owner assets, configured credentials and actual test evidence.

## Hotmart widget repair
- [x] Preserve the original purchase query, official callbacks, 15-second timeout, retry and lifecycle cleanup on all offer pages.
- [x] Protect the funnel iframe from tracking rewrites without disabling other tracking.
- [x] Run regression tests and desktop/mobile browser checks on all three offer pages: actual official SDK with simulated checkout data and local tracking response, no console errors or overflow.
- [ ] Verify acceptance, refusal and billing with a real Hotmart purchase (owner action required).
