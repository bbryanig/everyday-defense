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
- Post-purchase offer pages reuse FunnelOffer with optional final-offer presentation fields; pricing rules live in a tested data module. Why: the Hotmart integration stays shared without changing member access or the public sales funnel.
- Member area lives under `/app` (client-only, `ssr: false`); change the `/` sales page only on explicit request. Why: it is the live funnel.
- Access = private per-customer token in `members.access_token`, granted only by the verified Hotmart webhook (`/api/public/hotmart`, `X-HOTMART-HOTTOK`); no passwords or social login. Why: instant access on purchase, user rejected Google login.
- `members`/`purchases` tables have RLS with no policies; only server functions via service role touch them. Why: tokens are secrets.
- Activity content is static JSON in `src/data/`, tagged `tier: basic|premium`. Why: content is product, not user data.
- Every activity has its own unique photo mapped by id in `src/data/activity-images.json` (CDN asset URLs); never share one photo between activities. Why: user requirement for activity-specific images.
- Content discipline is Kickboxing only; never reintroduce Muay Thai/MMA techniques (knees, elbows, clinch) or wording. Activity ids are legacy and kept stable. Why: favorites/progress are keyed by id.
- Derive member access and branding authorization from approved purchase rows through the shared server entitlement calculation, not cached member flags; use the two existing curriculum flags for plan access. Why: revocations and bonus rules must apply to existing customers immediately without a redundant plans column.
- Background access-check errors preserve only the currently mounted, server-verified member session; initial failures stay gated and successful denials redirect. Database verification errors must throw, never masquerade as missing members. Why: temporary outages must not reset a class or bypass purchase verification.
- ActivityCard derives its lock from member access on every surface. Why: favorites must enforce the same tier indicators as the library.
- Activity demonstrations use a separate curated drill-videos registry keyed by exact activity ID; missing mappings hide the player, with tier checks before loading thumbnails or embeds. Why: generic category fallbacks and synthetic titles do not establish a genuine drill match.
- Audit both video registries with the local batch audit script; keep source metadata separate from footage, spoken-language and child-safety verification. Why: availability and folder navigation cannot certify exact demonstrations.
- Use the shared branding palette for the member layout, portalled controls and Custom App previews; restore document tokens when leaving the member area. Why: both customer colors must propagate consistently without affecting the public sales funnel.
- Primary-colored text/icons on light member-area surfaces use `text-accent-text` (darkened automatically when the chosen primary is too light); `text-primary` stays only on dark `bg-ink` surfaces and filled `bg-primary` buttons. Why: a white/near-white Custom App primary must never produce invisible text.
- Instructor weekly plan is built on its own member page and stored per device; the home "This Week" card reads it. Why: instructors need a fully custom week.
- Student and badge storage is shared via one helper used by Student Progress and Rewards. Why: both pages must stay in sync.
- Member expansion promotions use a shared provider and per-customer/device persisted start time; manual reopening never resets an active or expired window. Approved expansion purchases suppress promotions and supply active home/More status through the shared server entitlement calculation, independent of the library tier. Why: every surface must reflect verified subscription status and the same truthful countdown; checkout pricing remains controlled by Hotmart.
