import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Check, Copy, Gamepad2, Link2, Megaphone, Play, Star, Users } from "lucide-react";
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { claimTask, listFriends, listTasks, recordAd } from "@/lib/api.functions";
import { REF_BONUS, REF_PERCENT, TASK_AD_GAP_MS, fmt } from "@/lib/economy";
import { haptic, maybeAd, openLink } from "@/lib/telegram";


export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Tasks & Friends — NotRig" },
      { name: "description", content: "Complete tasks and invite friends to earn more NOT." },
      { property: "og:title", content: "Tasks — NotRig" },
      { property: "og:description", content: "Daily tasks, ads and invites with NOT rewards." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="Tasks"><Tasks /></AppShell>,
});

const ICONS: Record<string, any> = { megaphone: Megaphone, play: Play, users: Users, gamepad: Gamepad2, link: Link2, star: Star };
const TONES: Record<string, string> = { channel: "bg-gradient-primary", link: "bg-gradient-primary", ads: "bg-gradient-warm", referral: "bg-gradient-success", games: "bg-gradient-warm" };

function Tasks() {
  const { data: me, initData } = useMe();
  const act = useAction();
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState<"tasks" | "friends">("tasks");
  const { data: tasks } = useQuery({ queryKey: ["tasks", initData], queryFn: () => listTasks({ data: { initData: initData! } }), enabled: !!initData });
  const { data: friends } = useQuery({ queryKey: ["friends", initData], queryFn: () => listFriends({ data: { initData: initData! } }), enabled: !!initData && tab === "friends" });
  if (!me || !initData) return null;
  const refLink = `https://t.me/${me.bot}?startapp=r${me.id}`;

  const run = (t: NonNullable<typeof tasks>[number]) => {
    if ((t.kind === "link" || t.kind === "channel") && t.url && !opened[t.id]) {
      openLink(t.url); setOpened((o) => ({ ...o, [t.id]: true })); return;
    }
    act(async () => {
      if (await maybeAd("task", TASK_AD_GAP_MS)) await recordAd({ data: { initData, purpose: "task" } }).catch(() => {});
      return claimTask({ data: { initData, taskId: t.id } });
    }, (r) => `+${fmt(r.reward)} NOT`);
  };

  return (
    <div className="space-y-4">
      <div className="glass grid grid-cols-2 rounded-2xl p-1">
        {(["tasks", "friends"] as const).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-xl py-2 text-sm font-bold transition-all ${tab === k ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
            {k === "tasks" ? "Tasks" : `Friends (${me.refCount})`}
          </button>
        ))}
      </div>

      {tab === "friends" ? (
        <>
          <GlassCard className="space-y-3 text-center">
            <p className="text-lg font-bold">Invite friends</p>
            <p className="text-sm text-muted-foreground">+{REF_BONUS} NOT per friend + {REF_PERCENT * 100}% of their mining forever</p>
            <div className="grid grid-cols-2 gap-2">
              <PillButton tone="success" onClick={() => openLink(`https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent("⛏️ Mine Notcoin (NOT) for free with me!")}`)}>Share</PillButton>
              <PillButton tone="ghost" className="flex items-center justify-center gap-1" onClick={() => { navigator.clipboard.writeText(refLink); haptic("success"); }}>
                <Copy className="h-4 w-4" /> Copy link
              </PillButton>
            </div>
            <p className="text-xs text-muted-foreground">Referral earnings: <b className="text-foreground">{fmt(me.refEarned)} NOT</b></p>
          </GlassCard>
          <GlassCard className="divide-y divide-border p-0">
            {(friends ?? []).length === 0 && <p className="p-6 text-center text-sm text-muted-foreground">No friends yet</p>}
            {(friends ?? []).map((f, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3">
                <span className="font-semibold">{f.name}</span>
                <span className="tabular text-xs text-muted-foreground">{fmt(f.mined)} NOT</span>
              </div>
            ))}
          </GlassCard>
        </>
      ) : (
        <div className="space-y-2.5">
          {(tasks ?? []).map((t) => {
            const Icon = ICONS[t.icon] ?? Star;
            const counted = t.kind === "referral" || t.kind === "ads" || t.kind === "games";
            const ready = !counted || t.progress >= t.target;
            return (
              <GlassCard key={t.id} className="flex items-center gap-3 p-3">
                {taskPic(t) ? (
                  <img src={taskPic(t)!} alt="" width={44} height={44} loading="lazy" className="h-11 w-11 shrink-0 rounded-2xl bg-muted object-cover" />
                ) : (
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-primary-foreground ${TONES[t.kind] ?? "bg-gradient-primary"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold">{t.title}</p>
                  <p className="text-xs text-muted-foreground">
                    +{fmt(t.reward)} NOT{counted ? ` · ${Math.min(t.progress, t.target)}/${t.target}` : ""}{t.daily ? " · daily" : ""}
                  </p>
                </div>
                {t.completed ? (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-success/15 text-success"><Check className="h-5 w-5" /></div>
                ) : (
                  <PillButton tone={ready ? "success" : "ghost"} className="px-3 py-2 text-xs" onClick={() => run(t)} disabled={!ready}>
                    {(t.kind === "link" || t.kind === "channel") && t.url && !opened[t.id] ? "Start" : "Claim"}
                  </PillButton>
                )}
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

/** Task picture: the one set by admins, else the linked site's icon. */
function taskPic(t: { image?: string | null; url?: string | null; kind: string }) {
  if (t.image) return t.image;
  if (t.kind === "link" && t.url) { try { return `https://www.google.com/s2/favicons?domain=${new URL(t.url).hostname}&sz=128`; } catch { return null; } }
  return null;
}
