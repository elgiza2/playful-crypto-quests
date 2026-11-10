import { Link, useRouterState } from "@tanstack/react-router";
import { Pickaxe, ListChecks, Gamepad2, Server, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { useMe } from "@/hooks/use-app";
import { useTelegramBack } from "@/lib/telegram";
import { useCallback } from "react";
import { NOT_ICON, fmt } from "@/lib/economy";

const TABS = [
  { to: "/", label: "Mine", icon: Pickaxe },
  { to: "/tasks", label: "Tasks", icon: ListChecks },
  { to: "/games", label: "Games", icon: Gamepad2 },
  { to: "/servers", label: "Servers", icon: Server },
  { to: "/wallet", label: "Wallet", icon: Wallet },
] as const;

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  const { data: me, initData, isLoading } = useMe();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const goBack = useCallback(() => window.history.back(), []);
  useTelegramBack(path !== "/" ? goBack : null);

  return (
    <div className="mx-auto min-h-dvh max-w-md px-4 pb-32" style={{ paddingTop: "calc(var(--tg-safe-area-inset-top, 0px) + var(--tg-content-safe-area-inset-top, 0px) + 12px)" }}>
      <header className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {me?.photo ? (
            <img src={me.photo} alt="" className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <div className="glass flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold">{(me?.name ?? "N").slice(0, 1)}</div>
          )}
          <div>
            <p className="text-xs text-muted-foreground">{title}</p>
            <p className="text-base font-bold leading-tight">{me?.name || "NotRig"}</p>
          </div>
        </div>
        <div className="glass flex items-center gap-2 rounded-full py-1.5 pe-3 ps-1.5">
          <img src={NOT_ICON} alt="NOT" className="h-6 w-6 rounded-full" />
          <span className="tabular text-sm font-bold">{fmt(me?.balance ?? 0, 2)}</span>
        </div>
      </header>

      {initData === "" ? (
        <div className="glass animate-float-up rounded-3xl p-8 text-center">
          <img src="/images/notrig-avatar.jpg" alt="NotRig" width={96} height={96} className="mx-auto mb-4 h-24 w-24 rounded-[28px] ring-1 ring-glass-border" />
          <h1 className="text-xl font-bold">Open the app in Telegram</h1>
          <p className="mt-2 text-sm text-muted-foreground">NotRig runs inside the Telegram bot only.</p>
        </div>
      ) : isLoading || !me ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => <div key={i} className="glass h-28 animate-pulse rounded-3xl" />)}
        </div>
      ) : (
        <main className="animate-float-up">{children}</main>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md px-4 pb-[max(env(safe-area-inset-bottom),14px)]">
        <div className="glass flex items-center justify-between rounded-[28px] px-2 py-2">
          {TABS.map(({ to, label, icon: Icon }) => {
            const active = path === to;
            return (
              <Link key={to} to={to} className={`flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[11px] font-semibold transition-all ${active ? "bg-gradient-primary text-primary-foreground shadow-lg" : "text-muted-foreground"}`}>
                <Icon className="h-5 w-5" strokeWidth={active ? 2.5 : 2} />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function GlassCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`glass rounded-3xl p-4 ${className}`}>{children}</div>;
}

export function PillButton({ children, onClick, disabled, tone = "primary", className = "" }: {
  children: ReactNode; onClick?: () => void; disabled?: boolean; tone?: "primary" | "success" | "warm" | "ghost" | "pink"; className?: string;
}) {
  const tones = {
    primary: "bg-gradient-primary text-primary-foreground",
    success: "bg-gradient-success text-primary-foreground",
    warm: "bg-gradient-warm text-primary-foreground",
    ghost: "bg-secondary text-secondary-foreground border border-glass-border backdrop-blur-xl",
    pink: "bg-gradient-pink text-primary-foreground",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={`rounded-2xl px-4 py-3 text-sm font-bold shadow-sm transition-all active:scale-[0.97] disabled:opacity-50 ${tones[tone]} ${className}`}>
      {children}
    </button>
  );
}
