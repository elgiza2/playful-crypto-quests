import { Link, useRouterState } from "@tanstack/react-router";
import { Gem, CircleCheckBig, Joystick, Cpu, WalletMinimal } from "lucide-react";
import type { ReactNode } from "react";
import { useMe } from "@/hooks/use-app";
import { startAutoAds, useTelegramBack } from "@/lib/telegram";
import { useCallback, useEffect } from "react";
import { PrismBackground } from "@/components/PrismBackground";
import { useQuery } from "@tanstack/react-query";
import { adminWhoAmI } from "@/lib/admin.functions";
import { AUTO_AD_SETTINGS, NOT_ICON, fmt } from "@/lib/economy";

const TABS = [
  { to: "/", label: "Mine", icon: Gem },
  { to: "/tasks", label: "Tasks", icon: CircleCheckBig },
  { to: "/games", label: "Games", icon: Joystick },
  { to: "/servers", label: "NFTs", icon: Cpu },
  { to: "/wallet", label: "Wallet", icon: WalletMinimal },
] as const;

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  const { data: me, initData, isLoading } = useMe();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const goBack = useCallback(() => window.history.back(), []);
  const { data: who } = useQuery({ queryKey: ["who", initData], queryFn: () => adminWhoAmI({ data: { initData: initData! } }), enabled: !!initData, staleTime: 600_000 });
  const isAdmin = !!who?.role;
  useTelegramBack(path !== "/" ? goBack : null);
  useEffect(() => { if (initData) startAutoAds({ ...AUTO_AD_SETTINGS }); }, [initData]);

  return (
    <div className="mx-auto min-h-dvh max-w-md px-4 pb-32" style={{ paddingTop: "calc(var(--tg-safe-area-inset-top, 0px) + var(--tg-content-safe-area-inset-top, 0px) + 12px)" }}>
      <PrismBackground />
      <header className="mb-6 flex h-12 items-center justify-between">
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path d="M12 3 22 20H2z" fill="currentColor" /></svg>
          {isAdmin && <Link to="/101" className="rounded-lg border border-glass-border bg-secondary px-2.5 py-1 text-xs font-semibold">Admin</Link>}
        </div>
        <div className="flex h-9 items-center gap-2 rounded-lg border border-glass-border bg-secondary pe-3 ps-1.5">
          <img src={NOT_ICON} alt="NOT" className="h-6 w-6 rounded-full" />
          <span className="tabular text-sm font-medium">{fmt(me?.balance ?? 0, 2)}</span>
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
        <div className="flex items-center justify-between gap-1 rounded-full border border-glass-border bg-popover/80 p-1.5 shadow-glass backdrop-blur-2xl">
          {TABS.map(({ to, label, icon: Icon }) => {
            const active = path === to;
            return (
              <Link key={to} to={to} aria-label={label} className={`flex h-12 items-center justify-center gap-2 rounded-full transition-all duration-300 ${active ? "flex-[2] bg-foreground px-4 text-background" : "flex-1 text-muted-foreground"}`}>
                <Icon className="h-[22px] w-[22px] shrink-0" strokeWidth={active ? 2.2 : 1.7} />
                {active && <span className="text-sm font-semibold">{label}</span>}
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
