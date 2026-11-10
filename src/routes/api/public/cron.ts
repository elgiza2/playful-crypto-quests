import { createFileRoute } from "@tanstack/react-router";

// Takes no input and returns no data: it only advances idempotent scheduled jobs
// (daily notifications, gifts, community posts) that are already due.
export const Route = createFileRoute("/api/public/cron")({
  server: {
    handlers: {
      GET: async () => {
        const { runDueJobs } = await import("@/lib/bot.server");
        const processed = await runDueJobs(150);
        return Response.json({ ok: true, processed });
      },
    },
  },
});
