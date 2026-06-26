import { API_ASSET_BASE_URL } from "@/api/httpClient";
import { movesApi } from "@/api/movesApi";
import { speciesApi } from "@/api/speciesApi";
import type {
  CriarMoveRequest,
  CriarSpeciesRequest,
  ListMovesParams,
  MovesetSpeciesResponse,
  PageParams,
  PaginaResponse,
  SpeciesResponse,
  MoveResponse,
  AdicionarMoveAoMovesetSpeciesRequest,
} from "@/api/types";
import type { Move, Species } from "./types";
import { MOCK_MOVES, MOCK_MOVESETS, MOCK_SPECIES } from "./mockData";

export interface GamePage<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  page: number;
  size: number;
}

export function toGameSpecies(species: SpeciesResponse): Species {
  return {
    id: String(species.id),
    pokedexNumber: species.pokedexNumber,
    name: species.name,
    primaryType: species.primaryType,
    secondaryType: species.secondaryType,
    baseHp: species.baseHp,
    baseAttack: species.baseAttack,
    baseDefense: species.baseDefense,
    baseSpecialAttack: species.baseSpecialAttack,
    baseSpecialDefense: species.baseSpecialDefense,
    baseSpeed: species.baseSpeed,
    spriteRef: resolveSpriteRef(species.spriteRef),
    model3dRef: resolveModel3dRef(species.model3dRef),
  };
}

export function toGameMove(move: MoveResponse): Move {
  return {
    id: String(move.id),
    name: move.name,
    type: move.type,
    power: move.power,
    accuracy: move.accuracy,
    category: move.category,
    pp: move.pp,
  };
}

function toGamePage<TResponse, TGame>(page: PaginaResponse<TResponse>, map: (item: TResponse) => TGame): GamePage<TGame> {
  return {
    items: page.itens.map(map),
    totalItems: page.totalItens,
    totalPages: page.totalPaginas,
    page: page.pagina,
    size: page.tamanho,
  };
}

function movesetToMoves(moveset: MovesetSpeciesResponse[]): Move[] {
  return moveset.map((item) => toGameMove(item.move));
}

function resolveSpriteRef(ref: string | null) {
  if (!ref) return null;
  if (/^(https?:)?\/\//.test(ref) || ref.startsWith("data:") || ref.startsWith("blob:")) return ref;
  if (ref.startsWith("/")) return `${API_ASSET_BASE_URL}${ref}`;
  return ref;
}

function resolveModel3dRef(ref: string | null) {
  if (!ref) return null;
  if (/^(https?:)?\/\//.test(ref) || ref.startsWith("data:") || ref.startsWith("blob:")) return ref;
  if (ref.startsWith("/")) return `${API_ASSET_BASE_URL}${ref}`;
  if (/\.(glb|gltf)(\?.*)?$/i.test(ref)) return ref;
  return null;
}

export const api = {
  listSpecies: (params: PageParams = {}, signal?: AbortSignal) =>
    speciesApi.list(params, signal).then((page) => toGamePage(page, toGameSpecies)),
  createSpecies: (body: CriarSpeciesRequest, signal?: AbortSignal) =>
    speciesApi.create(body, signal).then(toGameSpecies),
  getSpecies: (id: number, signal?: AbortSignal) =>
    speciesApi.getById(id, signal).then(toGameSpecies),
  getSpeciesByPokedex: (n: number, signal?: AbortSignal) =>
    speciesApi.getByPokedexNumber(n, signal).then(toGameSpecies),
  listMoves: (params: ListMovesParams = {}, signal?: AbortSignal) =>
    movesApi.list(params, signal).then((page) => toGamePage(page, toGameMove)),
  createMove: (body: CriarMoveRequest, signal?: AbortSignal) =>
    movesApi.create(body, signal).then(toGameMove),
  listSpeciesMoves: (speciesId: number, signal?: AbortSignal) =>
    speciesApi.listMoves(speciesId, signal).then(movesetToMoves),
  addSpeciesMove: (
    speciesId: number,
    body: AdicionarMoveAoMovesetSpeciesRequest,
    signal?: AbortSignal,
  ) => speciesApi.addMove(speciesId, body, signal),
  removeSpeciesMove: (speciesId: number, moveId: number, signal?: AbortSignal) =>
    speciesApi.removeMove(speciesId, moveId, signal),
};

export const mock = {
  species: MOCK_SPECIES,
  moves: MOCK_MOVES,
  speciesPage: (page = 0, size = 20): GamePage<Species> => {
    const start = page * size;
    const items = MOCK_SPECIES.slice(start, start + size);
    return {
      items,
      totalItems: MOCK_SPECIES.length,
      totalPages: Math.max(1, Math.ceil(MOCK_SPECIES.length / size)),
      page,
      size,
    };
  },
  movesetFor: (speciesId: string): Move[] => MOCK_MOVESETS[speciesId] ?? MOCK_MOVES.slice(0, 3),
};
