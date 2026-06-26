import { apiRequest } from "./httpClient";
import type {
  AdicionarMoveAoMovesetSpeciesRequest,
  CriarSpeciesRequest,
  MovesetSpeciesResponse,
  PageParams,
  PaginaResponse,
  SpeciesMoveResponse,
  SpeciesResponse,
} from "./types";
import {
  validateAdicionarMoveRequest,
  validateCriarSpeciesRequest,
  validatePageParams,
  validatePositiveId,
} from "./validation";

export const speciesApi = {
  async create(body: CriarSpeciesRequest, signal?: AbortSignal) {
    validateCriarSpeciesRequest(body);
    return apiRequest<SpeciesResponse>("/api/species", {
      method: "POST",
      body: JSON.stringify(body),
      expectedStatus: 201,
      signal,
    });
  },

  async getById(id: number, signal?: AbortSignal) {
    validatePositiveId(id, "id");
    return apiRequest<SpeciesResponse>(`/api/species/${id}`, { signal });
  },

  async getByPokedexNumber(pokedexNumber: number, signal?: AbortSignal) {
    validatePositiveId(pokedexNumber, "pokedexNumber");
    return apiRequest<SpeciesResponse>(`/api/species/pokedex/${pokedexNumber}`, { signal });
  },

  async list(params: PageParams = {}, signal?: AbortSignal) {
    validatePageParams(params);
    return apiRequest<PaginaResponse<SpeciesResponse>>("/api/species", {
      query: { pagina: params.pagina ?? 0, tamanho: params.tamanho ?? 20 },
      signal,
    });
  },

  async addMove(speciesId: number, body: AdicionarMoveAoMovesetSpeciesRequest, signal?: AbortSignal) {
    validatePositiveId(speciesId, "speciesId");
    validateAdicionarMoveRequest(body);
    return apiRequest<SpeciesMoveResponse>(`/api/species/${speciesId}/moves`, {
      method: "POST",
      body: JSON.stringify(body),
      expectedStatus: 201,
      signal,
    });
  },

  async removeMove(speciesId: number, moveId: number, signal?: AbortSignal) {
    validatePositiveId(speciesId, "speciesId");
    validatePositiveId(moveId, "moveId");
    return apiRequest<void>(`/api/species/${speciesId}/moves/${moveId}`, {
      method: "DELETE",
      expectedStatus: 204,
      signal,
    });
  },

  async listMoves(speciesId: number, signal?: AbortSignal) {
    validatePositiveId(speciesId, "speciesId");
    return apiRequest<MovesetSpeciesResponse[]>(`/api/species/${speciesId}/moves`, { signal });
  },
};
