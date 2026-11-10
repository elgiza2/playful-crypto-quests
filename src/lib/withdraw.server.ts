import { supabaseAdmin as db } from "@/integrations/supabase/client.server";
import { tg } from "./tg.server";

/** Owner decision on a pending withdrawal. Approve = send NOT on-chain from the treasury; reject = refund. */
export async function decideWithdrawal(id: string, approve: boolean): Promise<{ ok: boolean; msg: string }> {
  // Claim the row atomically so a double tap can't pay twice.
  const { data: rows } = await db.from("withdrawals").update({ status: approve ? "processing" : "rejected" }).eq("id", id).eq("status", "pending").select("*");
  const w = rows?.[0];
  if (!w) return { ok: false, msg: "Already handled" };
  const amount = Number(w.amount);
  if (!approve) {
    await db.rpc("add_balance", { _uid: w.user_id, _amount: amount });
    await tg("sendMessage", { chat_id: w.user_id, parse_mode: "HTML", text: `<b>Your withdrawal was declined and ${amount} NOT returned to your balance.</b>` }).catch(() => {});
    return { ok: true, msg: "Rejected and refunded" };
  }
  let res: { ok: boolean; reason?: string };
  try {
    const { sendNot } = await import("./payout.server");
    res = await sendNot(w.address, amount, "NotRig withdrawal");
  } catch (e) {
    res = { ok: false, reason: e instanceof Error ? e.message : "send failed" };
  }
  if (!res.ok) {
    await db.from("withdrawals").update({ status: "pending", tx_note: res.reason ?? "failed" }).eq("id", id);
    return { ok: false, msg: `Not sent: ${res.reason}. Still pending.` };
  }
  await db.from("withdrawals").update({ status: "paid", tx_note: "sent" }).eq("id", id);
  await tg("sendMessage", { chat_id: w.user_id, parse_mode: "HTML", text: `<b>${amount} NOT has been sent to your wallet.</b>` }).catch(() => {});
  return { ok: true, msg: `Sent ${amount} NOT` };
}
