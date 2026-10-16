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
- Member area lives under `/app` (client-only, `ssr: false`); the existing `/` sales page must never be modified. Why: user's live page is off-limits.
- Access = private per-customer token in `members.access_token`, granted only by the verified Hotmart webhook (`/api/public/hotmart`, `X-HOTMART-HOTTOK`); no passwords or social login. Why: instant access on purchase, user rejected Google login.
- `members`/`purchases` tables have RLS with no policies; only server functions via service role touch them. Why: tokens are secrets.
- Activity content is static JSON in `src/data/`, tagged `tier: basic|premium`. Why: content is product, not user data.
