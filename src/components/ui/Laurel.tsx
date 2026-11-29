/**
 * Laurel wreath illustration, generated from geometry so both branches are
 * mirror images. Leaves pop in one by one (paused until the section is inked).
 */
const CX = 150;
const CY = 150;
const R = 118;
const START = 100; // degrees, y-down: 90 is straight down
const END = 245;
const COUNT = 11;

type Leaf = { x: number; y: number; rot: number; delay: number };

function branch(): Leaf[] {
  const out: Leaf[] = [];
  for (let k = 0; k < COUNT; k++) {
    const deg = START + (k / (COUNT - 1)) * (END - START);
    const a = (deg * Math.PI) / 180;
    const px = CX + R * Math.cos(a);
    const py = CY + R * Math.sin(a);
    for (const off of [-1, 1]) {
      out.push({
        x: px + Math.cos(a) * off * 9,
        y: py + Math.sin(a) * off * 9,
        rot: deg + 90 - off * 38,
        delay: 0.25 + k * 0.06,
      });
    }
  }
  return out;
}

const left = branch();
const right = left.map((l) => ({ ...l, x: 2 * CX - l.x, rot: 180 - l.rot }));
const p = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [CX + R * Math.cos(a), CY + R * Math.sin(a)].map((n) => n.toFixed(1));
};
const [sx, sy] = p(START);
const [ex, ey] = p(END);

export function Laurel({ className }: { className?: string }) {
  const stem = { "--len": 330, "--dur": "1.2s" } as React.CSSProperties;
  return (
    <svg viewBox="0 0 300 300" aria-hidden className={className}>
      <defs>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fcd34d" />
          <stop offset="1" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <path d={`M ${sx} ${sy} A ${R} ${R} 0 0 1 ${ex} ${ey}`} fill="none" stroke="#d97706" strokeWidth="3" strokeLinecap="round" className="draw" style={stem} />
      <path
        d={`M ${2 * CX - +sx} ${sy} A ${R} ${R} 0 0 0 ${2 * CX - +ex} ${ey}`}
        fill="none"
        stroke="#d97706"
        strokeWidth="3"
        strokeLinecap="round"
        className="draw"
        style={stem}
      />
      {[...left, ...right].map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.rot.toFixed(1)})`}>
          <ellipse
            rx="15"
            ry="6"
            fill="url(#leaf)"
            className="pop"
            style={{ "--rise-delay": `${l.delay}s`, transformBox: "fill-box", transformOrigin: "center" } as React.CSSProperties}
          />
        </g>
      ))}
    </svg>
  );
}
