import type { CreatureType, Species } from "./types";

export function titleCase(s: string): string {
  return s
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function typeClass(t: CreatureType): string {
  return `bg-type-${t.toLowerCase()}`;
}

export function computeMaxHp(species: Species, level: number): number {
  // Simple idle-style HP formula
  return Math.floor(((2 * species.baseHp) * level) / 100) + level + 10;
}

export function pad3(n: number): string {
  return n.toString().padStart(3, "0");
}