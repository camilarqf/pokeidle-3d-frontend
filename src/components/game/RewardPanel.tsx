import { CoinIcon, StarIcon, CaptureOrbIcon } from "./GameIcons";

export function RewardPanel({
  coinsPerMin,
  xpPerMin,
  capturesPerHour,
}: {
  coinsPerMin: number;
  xpPerMin: number;
  capturesPerHour: number;
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <Stat icon={<CoinIcon size={18} className="text-secondary" />} label="Coins/min" value={coinsPerMin.toFixed(1)} />
      <Stat icon={<StarIcon size={18} className="text-secondary" />} label="XP/min" value={xpPerMin.toFixed(1)} />
      <Stat icon={<CaptureOrbIcon size={18} className="text-primary" />} label="Captures/h" value={capturesPerHour.toFixed(0)} />
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-2.5 text-center shadow-card">
      <div className="flex items-center justify-center">{icon}</div>
      <div className="mt-1 display text-base font-bold tabular-nums">{value}</div>
      <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}