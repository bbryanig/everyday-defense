# Final Kids Kickboxing content review
## Reuse real videos by technique
- [ ] Persist one closest-technique reference for each of 338 activities using the existing 100 sources, permitting intentional reuse and deterministic variety.
- [ ] Replace blind fallback with technique ranking, preserve tiers and metadata/player order, and describe shared footage as technique references.
- [ ] Test mapping coverage, concrete technical matches, source validity and member desktop/mobile rendering; preserve the sales page.
## 250 folder videos and activity-link audit
- [ ] Reach 250 unique verified folder videos — blocked by missing verified replacement pool: only 100 existing sources; bounded research returned 18 unverified candidates, many explicitly incompatible. None added without evidence.
- [x] Execute a reproducible audit of all 338 activities and 100 folder videos. Zero exact mappings, zero duplicate source IDs; all 100 return public metadata/player OK and durations, but footage/English/child safety remain unverified.
- [x] Correct all 100 synthetic display titles to real YouTube titles, record actual durations/canonical sources and move the known combo video from Front Kicks to Punch-Kick Combos. Sales page untouched.
- [x] All 12 relevant tests passed; approved member opens corrected combo source and 26/24 folder counts on desktop/mobile with no overflow. Embed mounts; full YouTube playback not certified. Preview build OK.
## Activity detail demonstrations and related drills
- [x] Put identification, metadata, exact-match player slot, instructions and three related drills in the requested order; preserve the floating timer. No student quantities invented; organization reuses existing setup.
- [x] Add strict per-activity video selection and Basic/Premium tests; never reuse a generic category fallback. All 91 project tests passed; preview build OK.
- [x] Validate approved member favorites and related navigation on desktop and 390px mobile without horizontal overflow; report actual mapping coverage in `docs/activity-video-coverage.json`.
- [ ] Supply 90%+ unique, exact demonstrations — blocked by absence of fully verified videos for these custom drills: 0/338 registered, 305 required. Two researched candidates match only technique components and lack complete child-safety verification; neither was misrepresented as an exact demonstration.
## Video audit
- [x] Audit all 100 YouTube links in one parallel oEmbed execution; all returned HTTP 200, with 25 unique IDs per folder; requested video tests passed.
- [x] Save metadata evidence and audit limitations in `docs/videos-oembed-audit.json`.
- [ ] Replace unsuitable sources while retaining a verified library — blocked by missing footage/language/safety verification and replacement pool. Current audit recovered durations for all 100; 37 exceed five minutes. Historical oEmbed report is superseded by `docs/member-video-audit.json`.
## Coach-area connection recovery
- [x] Preserve the open class on temporary access-check failures; retry without granting unverified access and still redirect on confirmed denial.
- [x] Test connection failure, recovery and revoked access (48 tests passing); verify the existing approved test member stays on the same activity with its timer running while offline and after reconnecting; build OK.
## Final complete bundle downsell
- [x] Create `/downsell-2` with supplied images, $14.90 pricing and existing Hotmart widget.
- [x] Verify final offer and existing funnel pages at 390px and 1280px: images loaded, correct prices, no horizontal overflow, Hotmart iframe mounted; 3 pricing tests passed.
- [ ] Verify final-offer 1-click payment — requires a purchase session and the $14.90 offer configured in Hotmart; direct opening shows Hotmart's expected purchase-in-progress notice.
## Member expansion offer
- [x] Recognize approved expansion subscriptions and suppress their promotions.
- [x] Show active subscription status in home and More; verify approved/refunded test events through the protected webhook and desktop/mobile member flow (47 tests passing).
- [x] Add weekly member popup with persistent 10-minute countdown and approved checkout.
- [x] Add prominent subscription access in More and member home; provide a visual preview.
- [x] Test promotion timing and verify authenticated desktop/mobile flow.
- [x] Apply both Custom App colors throughout the member area and live previews; verify saving, reload persistence, desktop/mobile navigation and public-theme reset with the existing test customer.
- [x] Unify bonus entitlements for approved purchases and preserve Basic/Premium activity tiers.
- [x] Test purchase revocations and mixed-tier purchases; open all four bonus areas with the existing approved Bundle test customer.
- [ ] Verify Basic locks and upgrade checkout with a real Basic customer — no approved Basic purchase exists; entitlement rules are covered by tests.
- [x] Review the Earmuff activity and its existing photograph.
- [x] Correct only incompatible visible content, keeping all activity IDs and approved photos.
- [x] Verify activity count, unique photographs, tests, public text and the existing activity photo.
- [x] Save a versioned audit report after verification.
- [ ] Recheck the activity, favorites and progress in the authenticated member UI — blocked by unavailable customer access session; no purchase or access grants changed.
- [x] Technically load all 338 assigned images and compare underlying assets.
- [x] Reproduce and diagnose public navigation fetch errors — external Utmify localhost tracking service unavailable; integration preserved.
- [x] Run relevant tests and check public desktop/mobile navigation and unauthorized access.
- [x] Save final technical QA report distinguishing live checks from unavailable authenticated checks.
- [ ] Verify hosted tracking delivery — hosted preview redirected browser to Lovable login.
- [ ] Verify real Hotmart grant/revoke flow — Hotmart webhook secret and real purchase events unavailable; existing preview Bundle customer verified.
- [ ] Resolve email-only access recovery risk before release — changing this access flow requires an owner decision; current rules preserved.
## 2026-10-23 - Contraste do Custom App
- [x] Saudação "Welcome back, NAME" legível com primary clara
- [x] Novo token accent-text escurece primary clara em textos/ícones sobre fundo claro (videos, rewards, resources, plans, cards, nome)
- [x] Verificação Playwright: nome, pastas de vídeos e botão "All folders" legíveis
- [ ] Publicar para valer no site oficial
