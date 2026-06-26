import { useEffect, useState } from "react";
import { api, mock } from "./api";
import type { Move, Species } from "./types";

export type ApiStatus = "loading" | "live" | "mock" | "error";

interface SpeciesResult {
  data: Species[];
  status: ApiStatus;
  error: string | null;
  retry: () => void;
}

export function useSpecies(): SpeciesResult {
  const [data, setData] = useState<Species[]>([]);
  const [status, setStatus] = useState<ApiStatus>("loading");
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus("loading");
    setError(null);

    if (!api.isConfigured) {
      setData(mock.species);
      setStatus("mock");
      return () => ctrl.abort();
    }

    api
      .listSpecies(ctrl.signal)
      .then((res) => {
        setData(res);
        setStatus("live");
      })
      .catch((err: Error) => {
        if (ctrl.signal.aborted) return;
        setData(mock.species);
        setStatus("mock");
        setError(err.message);
      });

    return () => ctrl.abort();
  }, [tick]);

  return { data, status, error, retry: () => setTick((t) => t + 1) };
}

interface MovesetResult {
  data: Move[];
  status: ApiStatus;
}

export function useMoveset(speciesId: string | null): MovesetResult {
  const [data, setData] = useState<Move[]>([]);
  const [status, setStatus] = useState<ApiStatus>("loading");

  useEffect(() => {
    if (!speciesId) {
      setData([]);
      setStatus("loading");
      return;
    }
    const ctrl = new AbortController();
    setStatus("loading");

    const useMock = () => {
      setData(mock.movesetFor(speciesId));
      setStatus("mock");
    };

    if (!api.isConfigured || speciesId.startsWith("mock-")) {
      useMock();
      return () => ctrl.abort();
    }

    api
      .listSpeciesMoves(speciesId, ctrl.signal)
      .then((res) => {
        setData(res);
        setStatus("live");
      })
      .catch(() => {
        if (!ctrl.signal.aborted) useMock();
      });

    return () => ctrl.abort();
  }, [speciesId]);

  return { data, status };
}