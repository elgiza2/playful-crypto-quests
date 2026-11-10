// Browser-only: loaded with React.lazy so TON Connect never runs during SSR.
import { Buffer } from "buffer";
import { useEffect } from "react";
import { TonConnectButton, TonConnectUIProvider, useTonAddress, useTonConnectUI } from "@tonconnect/ui-react";
import { beginCell } from "@ton/core";

(globalThis as any).Buffer ??= Buffer;

const MANIFEST = "https://notrig.vercel.app/tonconnect-manifest.json";

type PayReq = { address: string; amount: number; memo: string };

function Inner({ pay, onSent, onError, onAddress, label }: {
  pay?: PayReq | null; onSent?: () => void; onError?: (m: string) => void; onAddress?: (a: string) => void; label?: string;
}) {
  const [ui] = useTonConnectUI();
  const address = useTonAddress();
  useEffect(() => { if (address) onAddress?.(address); }, [address]);

  if (!pay) return <div className="flex justify-center"><TonConnectButton /></div>;

  const send = async () => {
    try {
      if (!ui.connected) { await ui.openModal(); return; }
      const payload = beginCell().storeUint(0, 32).storeStringTail(pay.memo).endCell().toBoc().toString("base64");
      await ui.sendTransaction({
        validUntil: Math.floor(Date.now() / 1000) + 600,
        messages: [{ address: pay.address, amount: String(Math.round(pay.amount * 1e9)), payload }],
      });
      onSent?.();
    } catch (e: any) {
      onError?.(String(e?.message ?? "Payment cancelled"));
    }
  };

  return (
    <button onClick={send} className="w-full rounded-2xl bg-gradient-primary px-4 py-4 text-base font-bold text-primary-foreground shadow-lg transition-all active:scale-[0.97]">
      {ui.connected ? label ?? `Pay ${pay.amount} TON` : "Connect wallet"}
    </button>
  );
}

export default function TonKit(props: Parameters<typeof Inner>[0]) {
  return (
    <TonConnectUIProvider manifestUrl={MANIFEST} actionsConfiguration={{ twaReturnUrl: "https://t.me/Noveaibot" }}>
      <Inner {...props} />
    </TonConnectUIProvider>
  );
}
