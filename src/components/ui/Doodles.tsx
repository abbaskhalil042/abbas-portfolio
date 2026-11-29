import { cn } from "@/lib/cn";

/**
 * Hand-drawn illustration set. All strokes use currentColor and the `.draw`
 * class, so they ink themselves in on load (instantly under reduced motion).
 */

type P = { className?: string; delay?: number; dur?: number };

const style = (len: number, delay = 0.2, dur = 2.6) =>
  ({ "--len": len, "--delay": `${delay}s`, "--dur": `${dur}s` }) as React.CSSProperties;

/** Long looping scribble that sweeps across a section. */
export function Scribble({ className, delay = 0.3, dur = 3.2, variant = 0 }: P & { variant?: 0 | 1 }) {
  const d =
    variant === 0
      ? "M-40 230 C 120 140, 260 60, 330 160 C 390 250, 250 330, 210 250 C 170 170, 330 40, 470 120 C 610 200, 520 420, 640 470 C 760 520, 900 380, 960 460 C 1020 540, 1180 520, 1240 420 C 1300 320, 1180 230, 1260 160 C 1340 90, 1460 140, 1520 100"
      : "M1500 60 C 1380 20, 1300 120, 1360 200 C 1420 280, 1520 220, 1460 160 C 1400 100, 1240 160, 1200 300 C 1160 440, 1020 560, 880 520 C 740 480, 760 360, 860 380 C 960 400, 900 600, 700 640 C 500 680, 380 560, 240 600 C 100 640, 40 760, -40 720";
  return (
    <svg viewBox="0 0 1480 760" fill="none" preserveAspectRatio="none" aria-hidden className={className}>
      <path d={d} className="draw" style={style(4200, delay, dur)} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Curly arrow — points down-right by default. */
export function CurlyArrow({ className, delay = 1.2 }: P) {
  return (
    <svg viewBox="0 0 120 110" fill="none" aria-hidden className={className}>
      <path
        d="M8 12 C 40 4, 78 18, 70 44 C 64 64, 36 58, 44 40 C 52 22, 92 40, 100 92"
        className="draw"
        style={style(260, delay, 1.2)}
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M86 80 L 101 95 L 110 76" className="draw" style={style(60, delay + 1.1, 0.4)} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Four-point sparkle. */
export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <path d="M20 0 C 22 13, 27 18, 40 20 C 27 22, 22 27, 20 40 C 18 27, 13 22, 0 20 C 13 18, 18 13, 20 0 Z" fill="currentColor" />
    </svg>
  );
}

/** Rough underline. */
export function Underline({ className, delay = 0.6 }: P) {
  return (
    <svg viewBox="0 0 300 24" fill="none" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M4 16 C 60 6, 140 4, 296 10 M 30 20 C 110 13, 190 12, 270 16"
        className="draw"
        style={style(620, delay, 1.1)}
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn loop to circle a word. */
export function CircleMark({ className, delay = 0.6 }: P) {
  return (
    <svg viewBox="0 0 300 120" fill="none" preserveAspectRatio="none" aria-hidden className={className}>
      <path
        d="M250 18 C 180 -2, 40 6, 12 52 C -10 92, 90 116, 170 110 C 260 104, 306 70, 286 40 C 270 16, 200 10, 150 14"
        className="draw"
        style={style(820, delay, 1.4)}
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Little zig-zag squiggle. */
export function Squiggle({ className, delay = 0.4 }: P) {
  return (
    <svg viewBox="0 0 120 30" fill="none" aria-hidden className={className}>
      <path
        d="M4 20 Q 14 4, 24 18 T 44 18 T 64 18 T 84 18 T 104 18 T 116 12"
        className="draw"
        style={style(200, delay, 1)}
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Strip of tape for "stuck-on" cards. */
export function Tape({ className }: { className?: string }) {
  return <span aria-hidden className={cn("absolute block h-6 w-20 bg-[#f3d9a4]/80 shadow-sm", className)} />;
}
