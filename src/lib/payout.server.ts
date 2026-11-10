// Automatic NOT payouts from the treasury wallet (mnemonic stored as TREASURY_MNEMONIC).
import { mnemonicToPrivateKey } from "@ton/crypto";
import { Address, beginCell, internal, toNano, SendMode, TonClient, WalletContractV4, WalletContractV5R1 } from "@ton/ton";
import { NOT_JETTON } from "./economy";

async function jettonWalletOf(owner: string): Promise<{ wallet: string; balance: number } | null> {
  const r = await fetch(`https://tonapi.io/v2/accounts/${owner}/jettons/${NOT_JETTON}`);
  if (!r.ok) return null;
  const j: any = await r.json();
  return { wallet: j.wallet_address?.address, balance: Number(j.balance ?? 0) / 1e9 };
}

/** Sends `amount` NOT to `to`. Returns true when the transfer was submitted. */
export async function sendNot(to: string, amount: number, memo: string): Promise<{ ok: boolean; reason?: string }> {
  const words = (process.env["TREASURY_MNEMONIC"] ?? "").trim().split(/\s+/);
  if (words.length < 12) return { ok: false, reason: "no treasury" };
  const kp = await mnemonicToPrivateKey(words);
  const client = new TonClient({ endpoint: "https://toncenter.com/api/v2/jsonRPC" });

  // Use whichever wallet version actually holds enough NOT.
  for (const W of [WalletContractV5R1, WalletContractV4] as const) {
    const wallet = (W as any).create({ workchain: 0, publicKey: kp.publicKey });
    const owner = wallet.address.toString({ bounceable: false });
    const jw = await jettonWalletOf(owner);
    if (!jw?.wallet || jw.balance < amount) continue;

    const body = beginCell()
      .storeUint(0xf8a7ea5, 32).storeUint(Date.now(), 64)
      .storeCoins(BigInt(Math.round(amount * 1e9)))
      .storeAddress(Address.parse(to))
      .storeAddress(wallet.address)
      .storeBit(0)
      .storeCoins(1n)
      .storeBit(1).storeRef(beginCell().storeUint(0, 32).storeStringTail(memo).endCell())
      .endCell();

    const contract = client.open(wallet);
    const seqno: number = await (contract as any).getSeqno();
    await (contract as any).sendTransfer({
      seqno, secretKey: kp.secretKey, sendMode: SendMode.PAY_GAS_SEPARATELY + SendMode.IGNORE_ERRORS,
      messages: [internal({ to: Address.parse(jw.wallet), value: toNano("0.05"), bounce: true, body })],
    });
    return { ok: true };
  }
  return { ok: false, reason: "insufficient treasury balance" };
}
