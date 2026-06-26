export type PokemonType =
  | "NORMAL"
  | "FIRE"
  | "WATER"
  | "ELECTRIC"
  | "GRASS"
  | "ICE"
  | "FIGHTING"
  | "POISON"
  | "GROUND"
  | "FLYING"
  | "PSYCHIC"
  | "BUG"
  | "ROCK"
  | "GHOST"
  | "DRAGON"
  | "DARK"
  | "STEEL"
  | "FAIRY";

export type MoveCategory = "PHYSICAL" | "SPECIAL" | "STATUS";

export type MoveLearnMethod = "LEVEL_UP" | "TM" | "HM" | "TUTOR" | "EGG" | "EVENT";

export interface SpeciesResponse {
  id: number;
  pokedexNumber: number;
  name: string;
  primaryType: PokemonType;
  secondaryType: PokemonType | null;
  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  baseSpecialAttack: number;
  baseSpecialDefense: number;
  baseSpeed: number;
  spriteRef: string | null;
  model3dRef: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MoveResponse {
  id: number;
  name: string;
  type: PokemonType;
  power: number | null;
  accuracy: number | null;
  category: MoveCategory;
  pp: number;
  createdAt: string;
  updatedAt: string;
}

export interface PaginaResponse<T> {
  itens: T[];
  totalItens: number;
  totalPaginas: number;
  pagina: number;
  tamanho: number;
}

export interface SpeciesMoveResponse {
  id: number;
  speciesId: number;
  moveId: number;
  learnMethod: MoveLearnMethod;
  levelLearnedAt: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface MovesetSpeciesResponse {
  id: number;
  speciesId: number;
  move: MoveResponse;
  learnMethod: MoveLearnMethod;
  levelLearnedAt: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface SpeciesPorMoveResponse {
  id: number;
  moveId: number;
  species: SpeciesResponse;
  learnMethod: MoveLearnMethod;
  levelLearnedAt: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ErroResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  correlationKey: string;
  details: string[];
}

export interface CriarSpeciesRequest {
  pokedexNumber: number;
  name: string;
  primaryType: PokemonType;
  secondaryType?: PokemonType | null;
  baseHp: number;
  baseAttack: number;
  baseDefense: number;
  baseSpecialAttack: number;
  baseSpecialDefense: number;
  baseSpeed: number;
  spriteRef?: string | null;
  model3dRef?: string | null;
}

export interface CriarMoveRequest {
  name: string;
  type: PokemonType;
  power?: number | null;
  accuracy?: number | null;
  category: MoveCategory;
  pp: number;
}

export interface AdicionarMoveAoMovesetSpeciesRequest {
  moveId: number;
  learnMethod: MoveLearnMethod;
  levelLearnedAt?: number | null;
}

export interface ApiErrorDetails {
  message: string;
  details: string[];
  status: number;
  correlationKey: string | null;
}

export interface PageParams {
  pagina?: number;
  tamanho?: number;
}

export interface ListMovesParams extends PageParams {
  type?: PokemonType;
  category?: MoveCategory;
}
