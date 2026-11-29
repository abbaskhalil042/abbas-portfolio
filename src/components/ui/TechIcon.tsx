import type { TechMark } from "@/lib/stack";
import { cn } from "@/lib/cn";

export function luminance(hex: string) {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * App-icon style tile for a technology logo. Dark brand colours sit on a
 * white tile; everything else glows on a near-black tile.
 */
export function TechIcon({
  icon,
  className,
  label,
}: {
  icon: TechMark;
  className?: string;
  /** Accessible name. Omit for decorative use. */
  label?: string;
}) {
  const dark = luminance(icon.hex) < 0.06;
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "grid aspect-square place-items-center rounded-[24%] [container-type:inline-size] shadow-[0_12px_30px_-10px_rgb(0_0_0/0.35),inset_0_1px_0_rgb(255_255_255/0.12)]",
        dark ? "bg-white ring-1 ring-black/5" : "bg-[#141416]",
        className
      )}
    >
      {icon.text ? (
        <span className="font-display text-[26cqw] font-extrabold leading-none tracking-[-0.04em]" style={{ color: `#${icon.hex}` }}>
          {icon.text}
        </span>
      ) : (
        <svg viewBox="0 0 24 24" className="size-[52%]" fill={`#${icon.hex}`} aria-hidden>
          <path d={icon.path} />
        </svg>
      )}
    </span>
  );
}
