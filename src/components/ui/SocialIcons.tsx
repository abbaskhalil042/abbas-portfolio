import { siGithub, siLinkedin, siX } from "simple-icons";
import { cn } from "@/lib/cn";
import { socials } from "@/lib/site";

function Brand({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={path} />
    </svg>
  );
}

const icons: Record<string, (p: { className?: string }) => React.JSX.Element> = {
  GitHub: (p) => <Brand path={siGithub.path} {...p} />,
  LinkedIn: (p) => <Brand path={siLinkedin.path} {...p} />,
  "X / Twitter": (p) => <Brand path={siX.path} {...p} />,
};

/** Round social buttons. `tone` picks colours for light or dark backgrounds. */
export function SocialIcons({ tone = "light", className, size = "md" }: { tone?: "light" | "dark"; className?: string; size?: "sm" | "md" }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map((s) => {
        const Icon = icons[s.label];
        return (
          <li key={s.href}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              className={cn(
                "grid place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5",
                size === "sm" ? "size-9" : "size-11",
                tone === "light"
                  ? "border-fg/15 bg-bg text-fg hover:border-fg hover:bg-fg hover:text-bg"
                  : "border-white/20 text-white hover:border-white hover:bg-white hover:text-[#161616]"
              )}
            >
              <Icon className={size === "sm" ? "size-[15px]" : "size-[18px]"} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
