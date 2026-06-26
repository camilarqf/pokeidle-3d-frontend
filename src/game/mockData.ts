import type { Move, Species } from "./types";

export const MOCK_SPECIES: Species[] = [
  {
    id: "mock-1", pokedexNumber: 1, name: "bulbasaur",
    primaryType: "GRASS", secondaryType: "POISON",
    baseHp: 45, baseAttack: 49, baseDefense: 49,
    baseSpecialAttack: 65, baseSpecialDefense: 65, baseSpeed: 45,
    spriteRef: null, model3dRef: null,
  },
  {
    id: "mock-4", pokedexNumber: 4, name: "charmander",
    primaryType: "FIRE", secondaryType: null,
    baseHp: 39, baseAttack: 52, baseDefense: 43,
    baseSpecialAttack: 60, baseSpecialDefense: 50, baseSpeed: 65,
    spriteRef: null, model3dRef: null,
  },
  {
    id: "mock-7", pokedexNumber: 7, name: "squirtle",
    primaryType: "WATER", secondaryType: null,
    baseHp: 44, baseAttack: 48, baseDefense: 65,
    baseSpecialAttack: 50, baseSpecialDefense: 64, baseSpeed: 43,
    spriteRef: null, model3dRef: null,
  },
  {
    id: "mock-25", pokedexNumber: 25, name: "sparkmouse",
    primaryType: "ELECTRIC", secondaryType: null,
    baseHp: 35, baseAttack: 55, baseDefense: 40,
    baseSpecialAttack: 50, baseSpecialDefense: 50, baseSpeed: 90,
    spriteRef: null, model3dRef: null,
  },
  {
    id: "mock-16", pokedexNumber: 16, name: "skywing",
    primaryType: "NORMAL", secondaryType: "FLYING",
    baseHp: 40, baseAttack: 45, baseDefense: 40,
    baseSpecialAttack: 35, baseSpecialDefense: 35, baseSpeed: 56,
    spriteRef: null, model3dRef: null,
  },
  {
    id: "mock-19", pokedexNumber: 19, name: "scurrymouse",
    primaryType: "NORMAL", secondaryType: null,
    baseHp: 30, baseAttack: 56, baseDefense: 35,
    baseSpecialAttack: 25, baseSpecialDefense: 35, baseSpeed: 72,
    spriteRef: null, model3dRef: null,
  },
];

export const MOCK_MOVES: Move[] = [
  { id: "m1", name: "tackle", type: "NORMAL", power: 40, accuracy: 100, category: "PHYSICAL", pp: 35 },
  { id: "m2", name: "vine whip", type: "GRASS", power: 45, accuracy: 100, category: "PHYSICAL", pp: 25 },
  { id: "m3", name: "ember", type: "FIRE", power: 40, accuracy: 100, category: "SPECIAL", pp: 25 },
  { id: "m4", name: "water gun", type: "WATER", power: 40, accuracy: 100, category: "SPECIAL", pp: 25 },
  { id: "m5", name: "thunder shock", type: "ELECTRIC", power: 40, accuracy: 100, category: "SPECIAL", pp: 30 },
  { id: "m6", name: "growl", type: "NORMAL", power: null, accuracy: 100, category: "STATUS", pp: 40 },
  { id: "m7", name: "quick attack", type: "NORMAL", power: 40, accuracy: 100, category: "PHYSICAL", pp: 30 },
  { id: "m8", name: "leech seed", type: "GRASS", power: null, accuracy: 90, category: "STATUS", pp: 10 },
];

export const MOCK_MOVESETS: Record<string, Move[]> = {
  "mock-1": [MOCK_MOVES[1], MOCK_MOVES[0], MOCK_MOVES[5], MOCK_MOVES[7]],
  "mock-4": [MOCK_MOVES[2], MOCK_MOVES[0], MOCK_MOVES[5], MOCK_MOVES[6]],
  "mock-7": [MOCK_MOVES[3], MOCK_MOVES[0], MOCK_MOVES[5]],
  "mock-25": [MOCK_MOVES[4], MOCK_MOVES[6], MOCK_MOVES[0]],
  "mock-16": [MOCK_MOVES[0], MOCK_MOVES[6], MOCK_MOVES[5]],
  "mock-19": [MOCK_MOVES[0], MOCK_MOVES[6]],
};