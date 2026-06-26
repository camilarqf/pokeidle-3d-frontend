import { cn } from "@/lib/utils";

export function HpBar({
  current,
  max,
  showLabel = true,
  compact = false,
}: {
  current: number;
  max: number;
  showLabel?: boolean;
  compact?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100));
  const color =
    pct > 55 ? "bg-hp-high" : pct > 25 ? "bg-hp-mid" : "bg-hp-low";

  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-muted-foreground">
          <span>HP</span>
          <span className="tabular-nums text-foreground">
            {Math.max(0, Math.round(current))} / {max}
          </span>
        </div>
      )}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-muted",
          compact ? "h-2" : "h-3",
          "shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)]",
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width,background-color] duration-500 ease-out",
            color,
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}