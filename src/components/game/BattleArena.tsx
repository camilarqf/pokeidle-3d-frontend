import { cn } from "@/lib/utils";
import type { BattleCreature } from "@/game/types";
import { CreatureCard } from "./CreatureCard";

export function BattleArena({
  player,
  opponent,
  activePlayerId,
  onSelectPlayer,
}: {
  player: BattleCreature[];
  opponent: BattleCreature | null;
  activePlayerId: string | null;
  onSelectPlayer: (id: string) => void;
}) {
  return (
    <section className="container mt-4">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-arena p-4 shadow-card sm:p-6">
        <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-secondary/70 blur-2xl" />
        <div className="pointer-events-none absolute left-6 top-6 h-10 w-20 rounded-full bg-white/60 blur-md" />

        <div className="relative grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
          <div>
            <SideLabel label="Your team" align="left" />
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {player.map((c) => (
                <CreatureCard
                  key={c.species.id}
                  creature={c}
                  active={activePlayerId === c.species.id}
                  onSelect={() => onSelectPlayer(c.species.id)}
                  size="sm"
                />
              ))}
            </div>
          </div>

          <VsBadge />

          <div>
            <SideLabel label="Wild encounter" align="right" />
            <div className="mt-2 flex justify-end">
              {opponent ? (
                <div className="w-full max-w-sm">
                  <CreatureCard creature={opponent} flipped active size="md" />
                </div>
              ) : (
                <div className="w-full max-w-sm rounded-2xl border border-dashed border-border bg-card/60 p-6 text-center text-sm text-muted-foreground">
                  Searching for a wild creature…
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SideLabel({ label, align }: { label: string; align: "left" | "right" }) {
  return (
    <div
      className={cn(
        "inline-flex rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground/80 shadow-sm backdrop-blur",
        align === "right" && "ml-auto block w-fit",
      )}
    >
      {label}
    </div>
  );
}

function VsBadge() {
  return (
    <div className="flex items-center justify-center md:flex-col">
      <div className="display grid h-14 w-14 place-items-center rounded-full bg-gradient-fire text-xl font-extrabold text-white shadow-pop ring-4 ring-white/70">
        VS
      </div>
    </div>
  );
}