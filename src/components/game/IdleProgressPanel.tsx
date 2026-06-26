import { CoinIcon, StarIcon } from "./GameIcons";

export function IdleProgressPanel({
  xp,
  xpToNext,
  coins,
  stage,
}: {
  xp: number;
  xpToNext: number;
  coins: number;
  stage: number;
}) {
  const pct = Math.min(100, (xp / xpToNext) * 100);
  return (
    <div className="rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Idle Progress
          </div>
          <div className="display text-lg font-bold">Stage {stage}</div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-secondary/30 px-2.5 py-1 text-sm font-bold text-secondary-foreground">
          <CoinIcon size={16} className="text-secondary" />
          <span className="tabular-nums">{coins.toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-1 flex items-center justify-between text-[11px] font-bold text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <StarIcon size={12} className="text-secondary" /> XP
          </span>
          <span className="tabular-nums text-foreground">
            {Math.floor(xp)} / {xpToNext}
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-muted shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)]">
          <div
            className="h-full rounded-full bg-gradient-sun transition-[width] duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}