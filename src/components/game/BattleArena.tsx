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
      <div className="relative min-h-[520px] overflow-hidden rounded-3xl border border-border shadow-card">
        {/* Sky → ground backdrop with horizon */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100" />
        <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-b from-lime-300/80 via-lime-400/85 to-emerald-500/90" />
        <div className="absolute inset-x-0 top-[54%] h-px bg-white/40" />
        {/* Soft clouds */}
        <div className="pointer-events-none absolute left-[10%] top-[12%] h-10 w-32 rounded-full bg-white/70 blur-md" />
        <div className="pointer-essential absolute right-[14%] top-[20%] h-8 w-24 rounded-full bg-white/60 blur-md" />

        {/* Opponent platform (back, smaller — perspective) */}
        <div className="pointer-events-none absolute left-[58%] top-[44%] h-10 w-[34%] -translate-x-1/2 rounded-[50%] bg-emerald-700/30 blur-[2px]" />
        <div className="pointer-events-none absolute left-[58%] top-[45%] h-6 w-[28%] -translate-x-1/2 rounded-[50%] border-2 border-white/40 bg-lime-200/40" />

        {/* Player platform (front, larger) */}
        <div className="pointer-events-none absolute bottom-[8%] left-[24%] h-16 w-[44%] -translate-x-1/2 rounded-[50%] bg-emerald-800/35 blur-[3px]" />
        <div className="pointer-events-none absolute bottom-[10%] left-[24%] h-10 w-[38%] -translate-x-1/2 rounded-[50%] border-[3px] border-white/50 bg-lime-200/50" />

        {/* Opponent HUD — top-left, compact */}
        {opponent && (
          <CombatantHud
            creature={opponent}
            align="left"
            className="absolute left-4 top-4 z-30 w-[240px] sm:w-[260px]"
          />
        )}

        {/* Opponent creature — upper right, behind */}
        {opponent ? (
          <div className="absolute right-[6%] top-[18%] z-10 h-[210px] w-[30%] min-w-[220px]">
            <CreatureShowcase
              species={opponent.species}
              yaw={0.2}
              cameraZoom={1.15}
              modelScale={2.0}
              className="min-h-[210px]"
            />
          </div>
        ) : (
          <ShowcaseEmpty label="Searching…" className="absolute right-[12%] top-[28%]" />
        )}

        {/* Player creature — lower left, foreground, larger */}
        {activePlayer ? (
          <div className="absolute bottom-[10%] left-[4%] z-10 h-[300px] w-[34%] min-w-[260px]">
            <CreatureShowcase
              species={activePlayer.species}
              yaw={Math.PI}
              cameraZoom={1.32}
              modelScale={2.05}
              className="min-h-[300px]"
            />
          </div>
        ) : (
          <ShowcaseEmpty label="Select a creature" className="absolute bottom-[24%] left-[10%]" />
        )}

        {/* Player HUD — bottom-right, compact */}
        {activePlayer && (
          <CombatantHud
            creature={activePlayer}
            align="right"
            showHpNumbers
            className="absolute bottom-4 right-4 z-30 w-[260px] sm:w-[280px]"
          />
        )}

        {/* Team switcher — slim bar pinned bottom-left, only if >1 */}
        {player.length > 1 && (
          <div className="absolute bottom-4 left-4 z-30 flex max-w-[58%] flex-wrap items-center gap-1.5">
            {player.map((creature) => (
              <button
                key={creature.species.id}
                type="button"
                onClick={() => onSelectPlayer(creature.species.id)}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur transition",
                  (activePlayer?.species.id ?? "") === creature.species.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-white/70 bg-white/85 text-foreground hover:bg-white",
                  creature.status === "fainted" && "opacity-55",
                )}
              >
                {titleCase(creature.species.name)}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CombatantHud({
  creature,
  className,
  align = "left",
  showHpNumbers = false,
}: {
  creature: BattleCreature;
  className?: string;
  align?: "left" | "right";
  showHpNumbers?: boolean;
}) {
  const { species, level, currentHp, maxHp } = creature;

  return (
    <div
      className={cn(
        "rounded-[14px] border-[3px] border-foreground/80 bg-white/95 px-3 py-2 shadow-[0_4px_0_rgba(0,0,0,0.18)] backdrop-blur",
        align === "right" ? "skew-x-0" : "skew-x-0",
        className,
      )}
    >
      <div className={cn("flex items-center gap-2", align === "right" && "justify-end")}>
        <h3 className="display truncate text-[15px] font-extrabold leading-none">
          {titleCase(species.name)}
        </h3>
        <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
          Lv {level}
        </span>
        <span className="ml-auto rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-muted-foreground">
          #{pad3(species.pokedexNumber)}
        </span>
      </div>

      <div className="mt-1.5 flex items-center gap-2">
        <span className="display text-[10px] font-extrabold tracking-wider text-amber-600">HP</span>
        <div className="flex-1">
          <HpBar current={currentHp} max={maxHp} />
        </div>
      </div>

      <div className="mt-1 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <TypeBadge type={species.primaryType} size="sm" />
          {species.secondaryType && <TypeBadge type={species.secondaryType} size="sm" />}
        </div>
        {showHpNumbers && (
          <span className="tabular-nums text-[11px] font-bold text-foreground/80">
            {currentHp} / {maxHp}
          </span>
        )}
      </div>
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
