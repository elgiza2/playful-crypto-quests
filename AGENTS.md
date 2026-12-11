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

## Architecture
- Users are authenticated only by verifying Telegram WebApp initData (HMAC with the bot token) inside every server function; there is no Supabase Auth. Why: the app runs exclusively inside the Telegram bot.
- All DB access goes through server functions using the service-role client; tables have RLS on with no policies. Why: browser never talks to the database directly.
- Reward rules live in src/lib/economy.ts and are shared by server and UI. Why: one source of truth for amounts.
- Scheduled jobs (notifications, gifts, community posts) run idempotently from the Telegram webhook and GET /api/public/cron. Why: Lovable Cloud cron is not allowed for this project.
- Telegram webhook registration is an owner-only admin server function; it derives the request secret on the server and never exposes the bot token. Why: only project owners may change where bot updates are delivered.
- Production is published at https://playful-crypto-quests.lovable.app with Lovable publishing. Why: the user moved the app from Vercel to Lovable hosting.
