import { cn } from "@/lib/utils";
import type { CreatureType } from "@/game/types";
import { TypeIcon } from "./GameIcons";

const TYPE_BG: Record<CreatureType, string> = {
  NORMAL: "bg-type-normal", FIRE: "bg-type-fire", WATER: "bg-type-water",
  GRASS: "bg-type-grass", ELECTRIC: "bg-type-electric", ICE: "bg-type-ice",
  FIGHTING: "bg-type-fighting", POISON: "bg-type-poison", GROUND: "bg-type-ground",
  FLYING: "bg-type-flying", PSYCHIC: "bg-type-psychic", BUG: "bg-type-bug",
  ROCK: "bg-type-rock", GHOST: "bg-type-ghost", DRAGON: "bg-type-dragon",
  DARK: "bg-type-dark", STEEL: "bg-type-steel", FAIRY: "bg-type-fairy",
};

export function TypeBadge({
  type,
  size = "md",
  className,
}: {
  type: CreatureType;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-bold uppercase tracking-wide text-white shadow-sm",
        TYPE_BG[type],
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs",
        className,
      )}
    >
      <TypeIcon type={type} size={size === "sm" ? 10 : 12} />
      {type}
    </span>
  );
}