# PRACTICAL SELF-DEFENSE — native mobile implementation brief

## Target
Add a genuine native iOS and Android app to the existing Lovable project containing the desktop web application. Use Lovable's native mobile workflow (Expo + React Native) from the existing connected Lovable project. Do not create another product, repository or isolated backend.

## Shared identity and data
- App name: PRACTICAL SELF-DEFENSE.
- Customer-facing language: English.
- Share the existing backend, member records, approved-purchase entitlements and progress with the web app.
- Reuse the private per-customer access-token purchase model; do not add passwords or social login.
- Store the member token in iOS Keychain / Android secure storage, never plain AsyncStorage.
- Basic: 240 activities (80 per audience). Premium: 360 (120 per audience) and the three bonuses.
- Reuse the same program, lesson and activity IDs.
- Progress must use the server-backed member_progress record, not local-only state.

## Required native screens
1. Purchase-email access / claim.
2. Home dashboard.
3. Adult Personal Safety (8 weeks).
4. Women's Personal Safety (4 weeks).
5. Kids' Personal Safety (6 weeks; parent/guardian context always visible).
6. Week and lesson detail.
7. Activity library with search and audience/category filters.
8. Activity detail and completion.
9. Resource Center.
10. Progress and profile / sign-out.

## API contract
- POST /api/public/mobile-access with either { "email": "..." } or { "transaction": "..." }; returns an access token only for a verified, approved purchase.
- POST /api/public/mobile-progress with Authorization: Bearer <private-token> and { "action": "load" } loads member state.
- POST /api/public/mobile-progress with the same Authorization header and { "action": "save", "state": { ... } } saves member state.
- Server verifies token and approved entitlement on every request. Never trust a client-provided plan or member ID.
- Never expose Supabase service-role credentials to the mobile app.

## Native UX
- Use native navigation and controls, not a WebView wrapper.
- Handle safe areas, system bars, keyboard, different screen sizes, loading and error states.
- Show only supplied lesson or activity videos. If unavailable, show a not-produced state.
- Do not display an activity image until its approved image URL is supplied in src/data/activity-images.json.
- Request notification permissions only after a corresponding feature is implemented and the user opts in.

## Store readiness
Prepare iOS TestFlight/App Store and Android internal testing/Google Play deliverables through Lovable's native workflow. Do not claim approval or publication. The owner must supply Apple and Google developer accounts and approve store metadata.

## Verification
Test one approved account on desktop, iPhone and Android:
- Complete a lesson on desktop and confirm it on both mobile clients.
- Complete an activity on iPhone and confirm it on desktop and Android.
- Verify Basic/Premium locks server-side.
- Sign out and back in; progress remains.
- Test children's screens with parent/guardian language and no fighting instruction.
- Record real build and device-test results; never simulate them.
