import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/telegram/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { botToken, sha256Hex } = await import("@/lib/tg.server");
        const expected = (await sha256Hex(`tg-webhook:${botToken()}`)).slice(0, 48);
        if ((request.headers.get("X-Telegram-Bot-Api-Secret-Token") ?? "") !== expected) {
          return new Response("Unauthorized", { status: 401 });
        }
        const update = await request.json();
        const { handleUpdate, runDueJobs } = await import("@/lib/bot.server");
        try { await handleUpdate(update); } catch (e) { console.error("update failed", e); }
        try { await runDueJobs(15); } catch (e) { console.error("jobs failed", e); }
        return Response.json({ ok: true });
      },
    },
  },
});
