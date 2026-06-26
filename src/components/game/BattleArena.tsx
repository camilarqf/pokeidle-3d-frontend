import { cn } from "@/lib/utils";
import type { BattleCreature } from "@/game/types";
import { pad3, titleCase } from "@/game/utils";
import { CreatureShowcase } from "./CreatureShowcase";
import { HpBar } from "./HpBar";
import { TypeBadge } from "./TypeBadge";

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
  const activePlayer =
    player.find((creature) => creature.species.id === activePlayerId) ?? player[0] ?? null;

  return (
    <section className="container mt-4">
      <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-border bg-gradient-arena p-4 shadow-card sm:p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-sky-300/30" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-lime-400/25" />
        <div className="pointer-events-none absolute left-1/2 top-[48%] h-32 w-[86%] -translate-x-1/2 rounded-[50%] border-4 border-white/45" />
        <div className="pointer-events-none absolute left-[22%] top-[64%] h-20 w-[32%] -translate-x-1/2 rounded-[50%] bg-white/18 blur-sm" />
        <div className="pointer-events-none absolute left-[73%] top-[34%] h-16 w-[24%] -translate-x-1/2 rounded-[50%] bg-white/18 blur-sm" />

        <div className="relative z-30 flex items-start justify-between gap-3">
          <TeamSelector
            player={player}
            activePlayerId={activePlayer?.species.id ?? ""}
            onSelectPlayer={onSelectPlayer}
          />
          <SideLabel label="Wild encounter" />
        </div>

        {opponent ? (
          <>
            <CombatantHud creature={opponent} className="absolute left-6 top-24 z-20 w-[320px]" compact />
            <div className="absolute right-[12%] top-[14%] z-10 h-[260px] w-[30%] min-w-[280px]">
              <CreatureShowcase
                species={opponent.species}
                yaw={0.2}
                cameraZoom={1.15}
                modelScale={2.15}
                className="min-h-[260px]"
              />
            </div>
          </>
        ) : (
          <ShowcaseEmpty label="Searching" className="absolute right-[12%] top-[22%]" />
        )}

        <VsBadge />

        {activePlayer ? (
          <>
            <div className="absolute bottom-[12%] left-[10%] z-10 h-[300px] w-[28%] min-w-[260px]">
              <CreatureShowcase
                species={activePlayer.species}
                yaw={Math.PI}
                cameraZoom={1.32}
                modelScale={1.9}
                className="min-h-[300px]"
              />
            </div>
            <CombatantHud
              creature={activePlayer}
              className="absolute bottom-6 right-6 z-20 w-[360px]"
            />
          </>
        ) : (
          <ShowcaseEmpty label="Select a creature" className="absolute bottom-[22%] left-[10%]" />
        )}
      </div>
    </section>
  );
}

function CombatantHud({
  creature,
  className,
  compact = false,
}: {
  creature: BattleCreature;
  className?: string;
  compact?: boolean;
}) {
  const { species, level, currentHp, maxHp, status } = creature;

  return (
    <div className={cn("rounded-xl border border-white/60 bg-white/90 p-3 shadow-sm backdrop-blur", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="display truncate text-base font-bold leading-tight">
            {titleCase(species.name)}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
              Lv {level}
            </span>
            <TypeBadge type={species.primaryType} size="sm" />
            {species.secondaryType && <TypeBadge type={species.secondaryType} size="sm" />}
          </div>
        </div>
        <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-muted-foreground">
          #{pad3(species.pokedexNumber)}
        </span>
      </div>

      <div className={cn("mt-2", compact && "mt-1.5")}>
        <div className="mb-1 flex justify-between text-[10px] font-bold uppercase text-muted-foreground">
          <span>HP</span>
          <span>
            {currentHp} / {maxHp}
          </span>
        </div>
        <HpBar current={currentHp} max={maxHp} />
      </div>
      <div className={cn("mt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground", compact && "mt-1.5")}>
        {status}
      </div>
    </div>
  );
}

function TeamSelector({
  player,
  activePlayerId,
  onSelectPlayer,
}: {
  player: BattleCreature[];
  activePlayerId: string;
  onSelectPlayer: (id: string) => void;
}) {
  if (player.length <= 1) return <SideLabel label="Your team" />;

  return (
    <div className="flex max-w-[72%] flex-wrap items-center gap-1.5">
      <SideLabel label="Your team" />
      {player.map((creature) => (
        <button
          key={creature.species.id}
          type="button"
          onClick={() => onSelectPlayer(creature.species.id)}
          className={cn(
            "rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur transition",
            activePlayerId === creature.species.id
              ? "border-primary bg-primary text-primary-foreground"
              : "border-white/70 bg-white/80 text-foreground hover:bg-white",
            creature.status === "fainted" && "opacity-55",
          )}
        >
          {titleCase(creature.species.name)}
        </button>
      ))}
    </div>
  );
}

function ShowcaseEmpty({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cn("z-10 text-sm font-semibold text-muted-foreground", className)}>
      {label}
    </div>
  );
}

function SideLabel({ label }: { label: string }) {
  return (
    <div className="inline-flex rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground/80 shadow-sm backdrop-blur">
      {label}
    </div>
  );
}

function VsBadge() {
  return (
    <div className="absolute left-1/2 top-[49%] z-20 -translate-x-1/2 -translate-y-1/2">
      <div className="display grid h-14 w-14 place-items-center rounded-full bg-gradient-fire text-xl font-extrabold text-white shadow-pop ring-4 ring-white/70">
        VS
      </div>
    </div>
  );
}
