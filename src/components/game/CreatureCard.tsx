import { cn } from "@/lib/utils";
import type { BattleCreature } from "@/game/types";
import { pad3, titleCase } from "@/game/utils";
import { CreaturePortrait } from "./CreaturePortrait";
import { HpBar } from "./HpBar";
import { TypeBadge } from "./TypeBadge";

export function CreatureCard({
  creature,
  active = false,
  flipped = false,
  onSelect,
  size = "md",
}: {
  creature: BattleCreature;
  active?: boolean;
  flipped?: boolean;
  onSelect?: () => void;
  size?: "sm" | "md" | "lg";
}) {
  const { species, level, currentHp, maxHp, status } = creature;
  const portraitSize = size === "lg" ? 140 : size === "sm" ? 72 : 110;
  const hasGlbModel = !!species.model3dRef?.toLowerCase().endsWith(".glb");

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group relative w-full text-left",
        "rounded-2xl border bg-gradient-card p-3 shadow-card transition-all",
        "hover:-translate-y-0.5 hover:shadow-pop focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active && "border-primary ring-2 ring-primary/40",
        !active && "border-border",
        status === "fainted" && "opacity-60 grayscale",
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "relative shrink-0 rounded-xl bg-gradient-to-b from-sky-100 to-emerald-100 p-1",
            active && "animate-active-ring",
          )}
        >
          <div
            className={cn(
              status === "attacking" && "animate-shake",
              status === "hurt" && "animate-shake",
              "animate-float",
            )}
          >
            <CreaturePortrait species={species} size={portraitSize} flipped={flipped} />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="display truncate text-base font-bold leading-tight sm:text-lg">
              {titleCase(species.name)}
            </h3>
            <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-bold tabular-nums text-muted-foreground">
              #{pad3(species.pokedexNumber)}
            </span>
          </div>

          <div className="mt-1 flex items-center gap-1.5">
            <span className="rounded-md bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
              Lv {level}
            </span>
            <TypeBadge type={species.primaryType} size="sm" />
            {species.secondaryType && <TypeBadge type={species.secondaryType} size="sm" />}
            {hasGlbModel && (
              <span className="rounded-md bg-accent/15 px-1.5 py-0.5 text-[10px] font-bold text-accent">
                GLB
              </span>
            )}
          </div>

          <div className="mt-2">
            <HpBar current={currentHp} max={maxHp} />
          </div>

          <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider">
            <StatusBadge status={status} />
          </div>
        </div>
      </div>
    </button>
  );
}

function StatusBadge({ status }: { status: BattleCreature["status"] }) {
  const map = {
    idle: { label: "Ready", cls: "bg-muted text-muted-foreground" },
    attacking: { label: "Attacking!", cls: "bg-accent/15 text-accent" },
    hurt: { label: "Hurt", cls: "bg-hp-mid/20 text-amber-700" },
    fainted: { label: "Fainted", cls: "bg-destructive/15 text-destructive" },
  } as const;
  const s = map[status];
  return <span className={cn("rounded-md px-1.5 py-0.5", s.cls)}>{s.label}</span>;
}
