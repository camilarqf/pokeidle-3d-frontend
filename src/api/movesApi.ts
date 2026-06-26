import { apiRequest } from "./httpClient";
import type {
  CriarMoveRequest,
  ListMovesParams,
  MoveResponse,
  PaginaResponse,
  SpeciesPorMoveResponse,
} from "./types";
import {
  validateCriarMoveRequest,
  validateListMovesParams,
  validatePositiveId,
} from "./validation";

export const movesApi = {
  async create(body: CriarMoveRequest, signal?: AbortSignal) {
    validateCriarMoveRequest(body);
    return apiRequest<MoveResponse>("/api/moves", {
      method: "POST",
      body: JSON.stringify(body),
      expectedStatus: 201,
      signal,
    });
  },

  async getById(id: number, signal?: AbortSignal) {
    validatePositiveId(id, "id");
    return apiRequest<MoveResponse>(`/api/moves/${id}`, { signal });
  },

  async getByName(name: string, signal?: AbortSignal) {
    return apiRequest<MoveResponse>(`/api/moves/name/${encodeURIComponent(name)}`, { signal });
  },

  async list(params: ListMovesParams = {}, signal?: AbortSignal) {
    validateListMovesParams(params);
    return apiRequest<PaginaResponse<MoveResponse>>("/api/moves", {
      query: {
        pagina: params.pagina ?? 0,
        tamanho: params.tamanho ?? 20,
        type: params.type,
        category: params.category,
      },
      signal,
    });
  },

  async listSpecies(moveId: number, signal?: AbortSignal) {
    validatePositiveId(moveId, "moveId");
    return apiRequest<SpeciesPorMoveResponse[]>(`/api/moves/${moveId}/species`, { signal });
  },
};
