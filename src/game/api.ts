import type { Move, Species } from "./types";
import { MOCK_MOVES, MOCK_MOVESETS, MOCK_SPECIES } from "./mockData";

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") || "";

export class ApiUnavailableError extends Error {
  constructor(message = "Backend unavailable") {
    super(message);
    this.name = "ApiUnavailableError";
  }
}

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  if (!API_BASE) throw new ApiUnavailableError("VITE_API_BASE_URL not set");
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      headers: { Accept: "application/json" },
      signal,
    });
    if (!res.ok) throw new ApiUnavailableError(`HTTP ${res.status}`);
    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof ApiUnavailableError) throw err;
    throw new ApiUnavailableError((err as Error)?.message);
  }
}

export const api = {
  base: API_BASE,
  isConfigured: !!API_BASE,
  listSpecies: (signal?: AbortSignal) => request<Species[]>("/api/species", signal),
  getSpecies: (id: string, signal?: AbortSignal) =>
    request<Species>(`/api/species/${id}`, signal),
  getSpeciesByPokedex: (n: number, signal?: AbortSignal) =>
    request<Species>(`/api/species/pokedex/${n}`, signal),
  listMoves: (signal?: AbortSignal) => request<Move[]>("/api/moves", signal),
  listSpeciesMoves: (speciesId: string, signal?: AbortSignal) =>
    request<Move[]>(`/api/species/${speciesId}/moves`, signal),
};

export const mock = {
  species: MOCK_SPECIES,
  moves: MOCK_MOVES,
  movesetFor: (speciesId: string): Move[] => MOCK_MOVESETS[speciesId] ?? MOCK_MOVES.slice(0, 3),
};