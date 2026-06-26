import type { MoveCategory, PokemonType } from "@/api/types";

export type CreatureType = PokemonType;

export interface Species {
  id: string;
  pokedexNumber: number;
  name: string;
  primaryType: CreatureType;
  secondaryType?: CreatureType | null;
  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  baseSpecialAttack: number;
  baseSpecialDefense: number;
  baseSpeed: number;
  spriteRef?: string | null;
  model3dRef?: string | null;
}

export interface Move {
  id: string;
  name: string;
  type: CreatureType;
  power: number | null;
  accuracy: number | null;
  category: MoveCategory;
  pp: number;
}

export interface BattleCreature {
  species: Species;
  level: number;
  currentHp: number;
  maxHp: number;
  status: "idle" | "attacking" | "fainted" | "hurt";
}

export interface BattleLogEntry {
  id: string;
  text: string;
  kind: "info" | "damage" | "heal" | "reward" | "faint";
  timestamp: number;
}
