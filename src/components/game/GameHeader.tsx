import { Button } from "@/components/ui/button";
import { CaptureOrbIcon, CoinIcon, CogIcon } from "./GameIcons";

export function GameHeader({ coins, stage }: { coins: number; stage: number }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-white shadow-pop">
            <CaptureOrbIcon size={22} />
          </div>
          <div className="leading-tight">
            <h1 className="display text-base font-bold sm:text-lg">Monster Idle Quest</h1>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Stage {stage} · Auto-battling
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full bg-gradient-sun px-3 py-1.5 text-sm font-bold text-secondary-foreground shadow-card">
            <CoinIcon size={16} />
            <span className="tabular-nums">{coins.toLocaleString()}</span>
          </div>
          <Button variant="ghost" size="icon" aria-label="Settings" className="rounded-full">
            <CogIcon size={20} />
          </Button>
        </div>
      </div>
    </header>
  );
}