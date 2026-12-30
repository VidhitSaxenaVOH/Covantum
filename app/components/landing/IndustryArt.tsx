// Line illustrations for the industry cards. Every stroke uses pathLength=1
// so GSAP can "draw" it by animating stroke-dashoffset from 1 to 0.

const hexPts = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

const flatHex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");

export default function IndustryArt({ kind, className }: { kind: string; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" data-art>
      <defs>
        <linearGradient id={`grad-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0C5C84" />
          <stop offset="100%" stopColor="#0D7D7A" />
        </linearGradient>
      </defs>
      <polygon points={hexPts(200, 200, 176)} data-draw pathLength={1} className="frame" />
      <polygon points={hexPts(200, 200, 140)} data-draw pathLength={1} className="frame faint" />

      {kind === "pulse" && (
        <g>
          <path
            data-draw
            pathLength={1}
            className="main"
            stroke={`url(#grad-${kind})`}
            d="M40 210 H130 L150 170 L172 262 L196 120 L222 238 L238 200 H262 L274 184 L286 210 H360"
          />
          <circle cx="196" cy="120" r="6" data-pop className="gold" />
          <circle cx="130" cy="210" r="4" data-pop className="dotTeal" />
          <circle cx="262" cy="200" r="4" data-pop className="dotTeal" />
          <rect x="120" y="282" width="160" height="10" rx="5" data-pop className="soft" />
          <rect x="150" y="300" width="100" height="10" rx="5" data-pop className="soft" />
        </g>
      )}

      {kind === "molecule" && (
        <g>
          <polygon points={flatHex(160, 175, 46)} data-draw pathLength={1} className="main" stroke={`url(#grad-${kind})`} />
          <polygon points={flatHex(229, 215, 46)} data-draw pathLength={1} className="main" stroke={`url(#grad-${kind})`} />
          <polygon points={flatHex(229, 135, 46)} data-draw pathLength={1} className="main" stroke={`url(#grad-${kind})`} />
          <path data-draw pathLength={1} className="main" d="M114 175 L80 155 M275 215 L312 238 M275 135 L312 112 M160 221 L160 262" />
          {[
            [80, 155],
            [312, 238],
            [312, 112],
            [160, 262],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 2 ? 8 : 6} data-pop className={i === 2 ? "gold" : "dotTeal"} />
          ))}
        </g>
      )}

      {kind === "network" && (
        <g>
          <rect x="150" y="140" width="100" height="140" rx="16" data-draw pathLength={1} className="main" stroke={`url(#grad-${kind})`} />
          <path data-draw pathLength={1} className="main" d="M170 240 L188 222 L204 234 L230 196" />
          <path
            data-draw
            pathLength={1}
            className="thin"
            d="M150 170 L90 120 M250 170 L310 120 M150 250 L86 290 M250 250 L314 290 M200 140 L200 80"
          />
          {[
            [90, 120],
            [310, 120],
            [86, 290],
            [314, 290],
            [200, 80],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 4 ? 9 : 7} data-pop className={i === 4 ? "gold" : "dotTeal"} />
          ))}
          <circle cx="200" cy="265" r="4" data-pop className="dotTeal" />
        </g>
      )}
    </svg>
  );
}
