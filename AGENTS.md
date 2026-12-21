<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- Use bundled optimized image derivatives for public previews and member-home artwork, preloading only the leaf route's primary image. Why: fetch during access verification and smaller downloads reduce late image paint without caching private entitlements.
- Post-purchase offer pages reuse FunnelOffer with optional final-offer presentation fields; pricing rules live in a tested data module. Why: the Hotmart integration stays shared without changing member access or the public sales funnel.
- Member area lives under `/app` (client-only, `ssr: false`); change the `/` sales page only on explicit request. Why: it is the live funnel.
- Access = private per-customer token in `members.access_token`, granted only by the verified Hotmart webhook (`/api/public/hotmart`, `X-HOTMART-HOTTOK`); no passwords or social login. Why: instant access on purchase, user rejected Google login.
- `members`/`purchases` tables have RLS with no policies; only server functions via service role touch them. Why: tokens are secrets.
- Activity content is static JSON in `src/data/`, tagged `tier: basic|premium`. Why: content is product, not user data.
- Every activity has a unique image record keyed by activity id in `src/data/activity-images.json`. Until the owner supplies and approves the image, keep `url: null`; never invent, reuse or substitute an image. The exact production brief for each activity lives in `docs/ACTIVITY-IMAGE-PRODUCTION-MANIFEST.csv`. Why: the owner generates and visually approves every activity image.
- Content discipline is Kickboxing only; never reintroduce Muay Thai/MMA techniques (knees, elbows, clinch) or wording. Activity ids are legacy and kept stable. Why: favorites/progress are keyed by id.
- Derive member access and branding authorization from approved purchase rows through the shared server entitlement calculation, not cached member flags; use the two existing curriculum flags for plan access. Why: revocations and bonus rules must apply to existing customers immediately without a redundant plans column.
- Background access-check errors preserve only the currently mounted, server-verified member session; initial failures stay gated and successful denials redirect. Database verification errors must throw, never masquerade as missing members. Why: temporary outages must not reset a class or bypass purchase verification.
- ActivityCard derives its lock from member access on every surface. Why: favorites must enforce the same tier indicators as the library.
- Do not invent or auto-assign activity videos. No recording exists until the owner supplies it. Each lesson/activity must clearly show `not produced` or `pending instructor review` where applicable; never display a fabricated player, source link or claimed demonstration. Only attach owner-supplied footage after relevance, language, safety and instructor review. Why: no fabricated media or unsafe physical instruction.
- Audit both video registries with the local batch audit script; keep source metadata separate from footage, spoken-language and child-safety verification. Why: availability and folder navigation cannot certify exact demonstrations.
- Use the shared branding palette for the member layout, portalled controls and Custom App previews; restore document tokens when leaving the member area. Why: both customer colors must propagate consistently without affecting the public sales funnel.
- Primary-colored text/icons on light member-area surfaces use `text-accent-text` (darkened automatically when the chosen primary is too light); `text-primary` stays only on dark `bg-ink` surfaces and filled `bg-primary` buttons. Why: a white/near-white Custom App primary must never produce invisible text.
- Instructor weekly plan is built on its own member page and stored per device; the home "This Week" card reads it. Why: instructors need a fully custom week.
- Student and badge storage is shared via one helper used by Student Progress and Rewards. Why: both pages must stay in sync.
- Member expansion promotions use a shared provider and per-customer/device persisted start time; manual reopening never resets an active or expired window. Approved expansion purchases suppress promotions and supply active home/More status through the shared server entitlement calculation, independent of the library tier. Why: every surface must reflect verified subscription status and the same truthful countdown; checkout pricing remains controlled by Hotmart.

## PRACTICAL SELF-DEFENSE product constraints
- Brand: PRACTICAL SELF-DEFENSE. The owner's Facebook page is Everyday Defense Lab, but do not put `The Training Method` in this product name, logo, sales copy or customer-facing identity.
- Balance is mandatory: exactly 45 activities in each of the eight collections (adult, women, kids, home, public, digital, emergency, scenarios); 120 activities assigned to each audience (Adults / Men, Women, Kids ages 6–12). Basic has 240 activities (80 per audience); Premium has 360 (120 per audience). Add a test for these invariants.
- Keep the three curricula separate: Adult Personal Safety 8 weeks, Women's Personal Safety 4 weeks, Kids' Personal Safety 6 weeks. Children ages 6–12 require parent/guardian involvement and must not be taught to fight or confront adults.
- Main sales page `/` is explicitly in scope for conversion. Use only supplied PRACTICAL SELF-DEFENSE assets. Do not copy assets, claims, testimonials, checkout URLs or product content from any other project. No invented testimonials, guarantee terms, instructor credentials, videos, images or results.
- Original Bryan projects and repositories are out of scope. Only this repository may be changed.
