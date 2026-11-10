#!/bin/bash
# Builds a Vercel copy of the project outside the sandbox env and deploys it to production.
set -e
rm -rf /tmp/vbuild && mkdir -p /tmp/vbuild
rsync -a --exclude node_modules --exclude .git --exclude dist --exclude .output --exclude .vercel /dev-server/ /tmp/vbuild/
cd /tmp/vbuild
sed -i 's/export default defineConfig({/export default defineConfig({\n  nitro: { preset: "vercel" },/' vite.config.ts
bun install >/dev/null 2>&1
env -u LOVABLE_SANDBOX -u DEV_SERVER__PROJECT_PATH bun run build > /tmp/vbuild.log 2>&1 || { tail -30 /tmp/vbuild.log; exit 1; }
bunx vercel@latest --token "$VERCEL_TOKEN" link --yes --project notrig >/dev/null 2>&1
for n in SUPABASE_URL SUPABASE_SERVICE_ROLE_KEY SUPABASE_PUBLISHABLE_KEY TELEGRAM_BOT_TOKEN TELEGRAM_COMMUNITY_ID TON_PAYMENT_ADDRESS TREASURY_MNEMONIC; do [ -n "${!n}" ] && printf "%s" "${!n}" | bunx vercel@latest --token "$VERCEL_TOKEN" env add $n production --force >/dev/null 2>&1; done
bunx vercel@latest --token "$VERCEL_TOKEN" deploy --prebuilt --prod --yes > /tmp/vd.log 2>&1 || { tail -10 /tmp/vd.log; exit 1; }
echo DEPLOYED
