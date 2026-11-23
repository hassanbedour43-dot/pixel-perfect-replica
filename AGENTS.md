<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visible copy lives in `src/content/site.ts` (AR + EN, owner's verbatim text); components never hold literal copy. Why: the owner forbids invented or edited text.
- Pages live under `src/routes/$lang.*` (`ar` RTL, `en` LTR); `/` redirects to `/ar`. Layout uses logical properties (`ms/me`, `start/end`, `rtl:`) so it mirrors with `dir`. Why: both languages must mirror, not just swap text.
- Images ship as pre-sized WebP variants in `public/media` (site is self-hosted, CDN paths 404), with sizes recorded in `src/content/media-sizes.ts`; `<Picture>` builds srcset from them. Why: fast mobile loading without a runtime image service.
- Videos ship as a light phone copy and a sharper desktop copy, plus a still poster; the file only loads when it nears the viewport. Why: heavy media must not slow the site.
