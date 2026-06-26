import { useEffect, useState } from "react";
import { normalizeApiError } from "@/api/httpClient";
import { api, mock } from "./api";
import type { GamePage } from "./api";
import type { Move, Species } from "./types";

export type ApiStatus = "loading" | "live" | "mock" | "error";

interface SpeciesResult {
  data: Species[];
  page: GamePage<Species>;
  status: ApiStatus;
  error: string | null;
  details: string[];
  isEmpty: boolean;
  retry: () => void;
}

export function useSpecies({ pagina = 0, tamanho = 20 } = {}): SpeciesResult {
  const [data, setData] = useState<Species[]>([]);
  const [page, setPage] = useState<GamePage<Species>>(mock.speciesPage(pagina, tamanho));
  const [status, setStatus] = useState<ApiStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [details, setDetails] = useState<string[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus("loading");
    setError(null);
    setDetails([]);

    api
      .listSpecies({ pagina, tamanho }, ctrl.signal)
      .then((res) => {
        setPage(res);
        setData(res.items);
        setStatus("live");
      })
      .catch((err: unknown) => {
        if (ctrl.signal.aborted) return;
        const fallback = mock.speciesPage(pagina, tamanho);
        const normalized = normalizeApiError(err);
        setPage(fallback);
        setData(fallback.items);
        setStatus("mock");
        setError(normalized.message);
        setDetails(normalized.details);
      });

    return () => ctrl.abort();
  }, [pagina, tamanho, tick]);

  return {
    data,
    page,
    status,
    error,
    details,
    isEmpty: status !== "loading" && data.length === 0,
    retry: () => setTick((t) => t + 1),
  };
}

interface MovesetResult {
  data: Move[];
  status: ApiStatus;
  error: string | null;
  isEmpty: boolean;
}

export function useMoveset(speciesId: string | null): MovesetResult {
  const [data, setData] = useState<Move[]>([]);
  const [status, setStatus] = useState<ApiStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!speciesId) {
      setData([]);
      setStatus("loading");
      setError(null);
      return;
    }
    const ctrl = new AbortController();
    setStatus("loading");
    setError(null);

    const useMock = () => {
      setData(mock.movesetFor(speciesId));
      setStatus("mock");
    };

    if (speciesId.startsWith("mock-")) {
      useMock();
      return () => ctrl.abort();
    }

    const numericSpeciesId = Number(speciesId);
    api
      .listSpeciesMoves(numericSpeciesId, ctrl.signal)
      .then((res) => {
        setData(res);
        setStatus("live");
      })
      .catch((err: unknown) => {
        if (!ctrl.signal.aborted) {
          setError(normalizeApiError(err).message);
          useMock();
        }
      });

    return () => ctrl.abort();
  }, [speciesId]);

  return { data, status, error, isEmpty: status !== "loading" && data.length === 0 };
}
