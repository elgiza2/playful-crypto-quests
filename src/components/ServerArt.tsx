/** Generated glass emblem for a mining server: unique shape + hue per tier, no image files. */
const SHAPES = [
  "M50 12 88 80H12z",
  "M50 8 90 50 50 92 10 50z",
  "M50 8 86 29v42L50 92 14 71V29z",
  "M50 10a40 40 0 1 1 0 80a40 40 0 1 1 0-80z",
];
export function ServerArt({ tier, size = 96 }: { tier: number; size?: number }) {
  const hue = (tier * 47 + 190) % 360;
  const d = SHAPES[tier % SHAPES.length]!;
  const rings = 1 + Math.min(3, Math.floor(tier / 6));
  const id = `sa${tier}`;
  const c1 = `oklch(0.78 0.16 ${hue})`, c2 = `oklch(0.7 0.18 ${(hue + 70) % 360})`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="drop-shadow-[0_10px_24px_rgba(0,0,0,.5)]">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset="1" stopColor="#fff" stopOpacity=".02" /></linearGradient>
        <radialGradient id={`${id}g`} cx=".5" cy=".55" r=".5"><stop offset="0" stopColor={c1} stopOpacity=".55" /><stop offset="1" stopColor={c1} stopOpacity="0" /></radialGradient>
      </defs>
      <circle cx="50" cy="55" r="44" fill={`url(#${id}g)`} />
      {Array.from({ length: rings }, (_, i) => {
        const s = 1 - (i + 1) * 0.17;
        return <path key={i} d={d} fill="none" stroke={`url(#${id}s)`} strokeOpacity={0.35 + i * 0.15} strokeWidth={1.2} transform={`translate(${50 - 50 * s} ${52 - 52 * s}) scale(${s})`} />;
      })}
      <path d={d} fill={`url(#${id}f)`} stroke={`url(#${id}s)`} strokeWidth="2.2" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" transform="translate(1.5 1.5) scale(.97)" strokeDasharray="30 400" />
    </svg>
  );
}
