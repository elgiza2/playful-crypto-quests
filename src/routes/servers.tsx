import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Suspense, lazy, useEffect, useState } from "react";
import { Check, Loader2, Zap } from "lucide-react";
import { AppShell, GlassCard, PillButton } from "@/components/AppShell";
import { useAction, useMe } from "@/hooks/use-app";
import { checkPayment, createPayment, listServers } from "@/lib/api.functions";
import { TON_ICON, fmt } from "@/lib/economy";
import { useTelegramBack } from "@/lib/telegram";
const IMAGES = import.meta.glob("@/assets/nfts/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const img = (key: string) => Object.entries(IMAGES).find(([k]) => k.endsWith(`/${key}.webp`))?.[1];

const TonKit = lazy(() => import("@/components/ton/TonKit"));

export const Route = createFileRoute("/servers")({
  head: () => ({
    meta: [
      { title: "NFTs — NotRig" },
      { name: "description", content: "Own a rare character NFT and mine up to 20,000 NOT per hour." },
      { property: "og:title", content: "NFTs — NotRig" },
      { property: "og:description", content: "Rare character NFTs that boost NOT mining." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AppShell title="NFTs"><Servers /></AppShell>,
});

type Srv = { id: string; name: string; image: string; tier: number; price: number; rate: number; days: number; supply: number | null; sold: number };
const left = (s: Srv) => (s.supply == null ? null : Math.max(0, s.supply - s.sold));

function Servers() {
  const { initData } = useMe();
  const act = useAction();
  const [sel, setSel] = useState<Srv | null>(null);
  const [pay, setPay] = useState<{ id: string; memo: string; amount: number; address: string } | null>(null);
  const [state, setState] = useState<"idle" | "waiting" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const { data } = useQuery({ queryKey: ["servers", initData], queryFn: () => listServers({ data: { initData: initData! } }), enabled: !!initData });
  useTelegramBack(sel ? () => { setSel(null); setPay(null); setState("idle"); } : null);

  // Poll silently after the wallet sends the transaction.
  useEffect(() => {
    if (state !== "waiting" || !pay || !initData) return;
    let n = 0;
    const t = setInterval(async () => {
      n++;
      const r = await checkPayment({ data: { initData, paymentId: pay.id } }).catch(() => null);
      if (r?.confirmed) { setState("done"); clearInterval(t); act(async () => r); }
      else if (n > 36) { clearInterval(t); setState("error"); setErr("Payment not found yet. It may take a few minutes — reopen this server to check again."); }
    }, 5000);
    return () => clearInterval(t);
  }, [state, pay, initData]);

  if (!initData || !data) return null;

  const open = async (s: Srv) => {
    if (left(s) === 0 && !data.owned.some((o) => o.serverId === s.id)) return;
    setSel(s); setState("idle"); setErr("");
    const r = await act(() => createPayment({ data: { initData, serverId: s.id } }));
    if (r) setPay(r);
  };

  if (sel) {
    const owned = data.owned.find((o) => o.serverId === sel.id);
    return (
      <div className="space-y-4">
        <GlassCard className="flex flex-col items-center pt-8 text-center">
          <img src={img(sel.image)} alt={sel.name} width={384} height={384} className="h-56 w-56 rounded-3xl object-cover" />
          <p className="mt-4 text-2xl font-extrabold">{sel.name}</p>
          <p className="text-sm text-muted-foreground">{sel.supply ? `Limited edition of ${sel.supply}` : `Tier ${sel.tier}`}</p>
          <div className="mt-5 grid w-full grid-cols-3 gap-2">
            <Spec label="Speed" value={`+${fmt(sel.rate)}/h`} />
            <Spec label="Duration" value={`${sel.days} days`} />
            <Spec label="Left" value={left(sel) == null ? "∞" : `${left(sel)}`} />
          </div>
        </GlassCard>
        {owned && <p className="text-center text-xs font-semibold text-success">Active until {new Date(owned.expiresAt).toLocaleDateString("en-US")}</p>}
        {state === "done" ? (
          <GlassCard className="flex items-center justify-center gap-2 py-5 font-bold text-success"><Check className="h-5 w-5" /> Server activated</GlassCard>
        ) : state === "waiting" ? (
          <GlassCard className="flex items-center justify-center gap-2 py-5 text-sm font-semibold"><Loader2 className="h-4 w-4 animate-spin" /> Confirming payment on TON…</GlassCard>
        ) : pay ? (
          <Suspense fallback={<div className="glass h-14 animate-pulse rounded-2xl" />}>
            <TonKit pay={pay} onSent={() => setState("waiting")} onError={(m) => { setErr(m); }} />
          </Suspense>
        ) : (
          <div className="glass h-14 animate-pulse rounded-2xl" />
        )}
        {err && <p className="text-center text-xs text-muted-foreground">{err}</p>}
        {state === "error" && pay && <PillButton tone="ghost" className="w-full" onClick={() => setState("waiting")}>Check again</PillButton>}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Limited collection</p>
        <p className="font-serif-display text-4xl leading-none">Rare NFTs</p>
        <p className="mt-2 text-sm text-muted-foreground">Each character mines NOT for you for 30 days. Only a few copies of each exist.</p>
      </div>
      <Suspense fallback={null}><TonKit /></Suspense>
      <div className="grid grid-cols-2 gap-3">
        {(data.servers as Srv[]).map((s) => {
          const owned = data.owned.some((o) => o.serverId === s.id);
          return (
            <button key={s.id} onClick={() => open(s)} className="glass relative flex flex-col items-start rounded-2xl p-3 text-left transition-transform active:scale-[0.97]">
              {owned && <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-success" aria-label="Active" />}
              <img src={img(s.image)} alt={s.name} width={384} height={384} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />
              <p className="mt-2 font-serif-display text-xl leading-tight">{s.name}</p>
              <p className="tabular text-[11px] text-muted-foreground">+{fmt(s.rate)} NOT / hour</p>
              <div className="hairline my-3 w-full" />
              <span className="flex w-full items-center justify-between text-xs">
                <span className="text-dim">{left(s) === 0 ? "Sold out" : left(s) == null ? `Tier ${s.tier}` : `${left(s)} left`}</span>
                <span className="flex items-center gap-1 font-semibold"><img src={TON_ICON} alt="" className="h-3.5 w-3.5 rounded-full" />{s.price}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-muted p-3">
      <p className="text-[11px] text-muted-foreground">{label}</p>
      <p className="tabular text-sm font-bold">{value}</p>
    </div>
  );
}
