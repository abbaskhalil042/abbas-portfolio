import { cn } from "@/lib/cn";

/**
 * A drawn schematic of Coddy's layout — explicitly a diagram, not a
 * screenshot (the original demo is offline). Pure HTML/CSS, theme-aware.
 */
export function EditorSchematic({ className }: { className?: string }) {
  const bar = (w: string, accent = false) => (
    <span className={cn("block h-[0.45em] rounded-full", accent ? "bg-accent/80" : "bg-fg/20")} style={{ width: w }} />
  );

  return (
    <div
      role="img"
      aria-label="Schematic of the Coddy editor: a header bar, a code pane with HTML, CSS and JS tabs on the left, a resizable divider, and a live preview pane on the right."
      className={cn("relative flex h-full w-full items-center justify-center bg-surface p-[5%] text-[clamp(0.5rem,0.9vw,0.85rem)]", className)}
    >
      <div className="flex h-full w-full flex-col border border-fg/30 bg-surface">
        <div className="flex items-center justify-between border-b border-fg/30 px-[3%] py-[1.4%]">
          <span className="font-mono uppercase tracking-wider text-muted">Coddy</span>
          <span className="flex gap-[0.8em]">
            <span className="h-[0.6em] w-[3.5em] rounded-full bg-fg/20" />
            <span className="h-[0.6em] w-[3.5em] rounded-full bg-fg" />
          </span>
        </div>
        <div className="flex flex-1">
          <div className="flex w-1/2 flex-col">
            <div className="flex border-b border-fg/30">
              {["HTML", "CSS", "JS"].map((t, i) => (
                <span key={t} className={cn("border-r border-fg/30 px-[1.4em] py-[0.7em]", i === 0 ? "bg-fg text-bg" : "text-muted")}>
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-[0.9em] p-[6%]">
              {bar("40%", true)}
              {bar("62%")}
              {bar("48%")}
              {bar("70%")}
              {bar("30%", true)}
              {bar("55%")}
              {bar("38%")}
            </div>
          </div>
          <div className="relative w-px bg-fg/30">
            <span className="absolute left-1/2 top-1/2 h-[2.4em] w-[0.6em] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/40 bg-surface" />
          </div>
          <div className="flex w-1/2 flex-col items-center justify-center gap-[0.8em] p-[6%]">
            <span className="text-[2em] font-bold leading-none tracking-tight">Hello, world</span>
            <span className="uppercase tracking-wider text-muted">live preview · iframe</span>
          </div>
        </div>
      </div>
      <span className="absolute bottom-[1.5%] right-[5%] font-mono text-[0.7em] uppercase tracking-widest text-muted">Schematic</span>
    </div>
  );
}
