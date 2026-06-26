import { useCallback, useEffect, useState } from "react";
import { movesApi } from "./movesApi";
import { speciesApi } from "./speciesApi";
import type {
  AdicionarMoveAoMovesetSpeciesRequest,
  CriarMoveRequest,
  CriarSpeciesRequest,
  ListMovesParams,
  MoveResponse,
  MovesetSpeciesResponse,
  PageParams,
  PaginaResponse,
  SpeciesPorMoveResponse,
  SpeciesResponse,
} from "./types";
import { normalizeApiError } from "./httpClient";
import type { ApiErrorDetails } from "./types";

export type AsyncStatus = "idle" | "loading" | "success" | "error";

interface QueryState<T> {
  data: T | null;
  status: AsyncStatus;
  error: ApiErrorDetails | null;
  isLoading: boolean;
  isEmpty: boolean;
  retry: () => void;
}

function useApiQuery<T>(
  enabled: boolean,
  empty: (data: T | null) => boolean,
  load: (signal: AbortSignal) => Promise<T>,
  deps: unknown[],
): QueryState<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<AsyncStatus>(enabled ? "loading" : "idle");
  const [error, setError] = useState<ApiErrorDetails | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setStatus("idle");
      return;
    }

    const ctrl = new AbortController();
    setStatus("loading");
    setError(null);

    load(ctrl.signal)
      .then((result) => {
        setData(result);
        setStatus("success");
      })
      .catch((err) => {
        if (ctrl.signal.aborted) return;
        setError(normalizeApiError(err));
        setStatus("error");
      });

    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, tick, ...deps]);

  return {
    data,
    status,
    error,
    isLoading: status === "loading",
    isEmpty: status === "success" && empty(data),
    retry: () => setTick((value) => value + 1),
  };
}

export function useSpeciesPage(params: PageParams = {}) {
  return useApiQuery<PaginaResponse<SpeciesResponse>>(
    true,
    (data) => !data?.itens.length,
    (signal) => speciesApi.list(params, signal),
    [params.pagina, params.tamanho],
  );
}

export function useSpeciesById(id: number | null) {
  return useApiQuery<SpeciesResponse>(
    id != null,
    (data) => data == null,
    (signal) => speciesApi.getById(id as number, signal),
    [id],
  );
}

export function useSpeciesByPokedexNumber(pokedexNumber: number | null) {
  return useApiQuery<SpeciesResponse>(
    pokedexNumber != null,
    (data) => data == null,
    (signal) => speciesApi.getByPokedexNumber(pokedexNumber as number, signal),
    [pokedexNumber],
  );
}

export function useMovesPage(params: ListMovesParams = {}) {
  return useApiQuery<PaginaResponse<MoveResponse>>(
    true,
    (data) => !data?.itens.length,
    (signal) => movesApi.list(params, signal),
    [params.pagina, params.tamanho, params.type, params.category],
  );
}

export function useMoveById(id: number | null) {
  return useApiQuery<MoveResponse>(
    id != null,
    (data) => data == null,
    (signal) => movesApi.getById(id as number, signal),
    [id],
  );
}

export function useMoveByName(name: string | null) {
  return useApiQuery<MoveResponse>(
    !!name,
    (data) => data == null,
    (signal) => movesApi.getByName(name as string, signal),
    [name],
  );
}

export function useSpeciesMoves(speciesId: number | null) {
  return useApiQuery<MovesetSpeciesResponse[]>(
    speciesId != null,
    (data) => !data?.length,
    (signal) => speciesApi.listMoves(speciesId as number, signal),
    [speciesId],
  );
}

export function useMoveSpecies(moveId: number | null) {
  return useApiQuery<SpeciesPorMoveResponse[]>(
    moveId != null,
    (data) => !data?.length,
    (signal) => movesApi.listSpecies(moveId as number, signal),
    [moveId],
  );
}

export function useSpeciesMutations() {
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [error, setError] = useState<ApiErrorDetails | null>(null);

  const run = useCallback(async <T,>(request: Promise<T>) => {
    setStatus("loading");
    setError(null);
    try {
      const result = await request;
      setStatus("success");
      return result;
    } catch (err) {
      const normalized = normalizeApiError(err);
      setError(normalized);
      setStatus("error");
      throw normalized;
    }
  }, []);

  return {
    status,
    error,
    createSpecies: (body: CriarSpeciesRequest) => run(speciesApi.create(body)),
    addMoveToSpecies: (speciesId: number, body: AdicionarMoveAoMovesetSpeciesRequest) =>
      run(speciesApi.addMove(speciesId, body)),
    removeMoveFromSpecies: (speciesId: number, moveId: number) =>
      run(speciesApi.removeMove(speciesId, moveId)),
  };
}

export function useMoveMutations() {
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [error, setError] = useState<ApiErrorDetails | null>(null);

  const createMove = useCallback(async (body: CriarMoveRequest) => {
    setStatus("loading");
    setError(null);
    try {
      const result = await movesApi.create(body);
      setStatus("success");
      return result;
    } catch (err) {
      const normalized = normalizeApiError(err);
      setError(normalized);
      setStatus("error");
      throw normalized;
    }
  }, []);

  return { status, error, createMove };
}
