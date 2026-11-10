import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getMe } from "@/lib/api.functions";
import { getInitData, haptic } from "@/lib/telegram";

export function useInitData() {
  const [initData, setInitData] = useState<string | null>(null);
  useEffect(() => {
    let tries = 0;
    const t = setInterval(() => {
      const d = getInitData();
      if (d || ++tries > 15) { setInitData(d); clearInterval(t); }
    }, 100);
    return () => clearInterval(t);
  }, []);
  return initData;
}

export function useMe() {
  const initData = useInitData();
  const q = useQuery({
    queryKey: ["me", initData],
    queryFn: () => getMe({ data: { initData: initData! } }),
    enabled: !!initData,
    refetchInterval: 30_000,
  });
  return { ...q, initData };
}

export function useAction() {
  const qc = useQueryClient();
  return async <T,>(fn: () => Promise<T>, success?: (r: T) => string | void) => {
    try {
      const r = await fn();
      const msg = success?.(r);
      if (msg) { toast.success(msg); haptic("success"); }
      qc.invalidateQueries();
      return r;
    } catch (e: any) {
      haptic("error");
      toast.error(String(e?.message ?? e).replace(/^Error:\s*/, ""));
      return undefined;
    }
  };
}
