import { Button } from "@/components/ui/button";
import type { ApiStatus } from "@/game/hooks";

export function ApiStatusBanner({
  status,
  error,
  onRetry,
}: {
  status: ApiStatus;
  error?: string | null;
  onRetry?: () => void;
}) {
  if (status === "live" || status === "loading") return null;

  return (
    <div role="status" className="container mt-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-secondary/40 bg-secondary/15 px-3 py-2 text-sm text-secondary-foreground">
        <div>
          <strong className="font-bold">Demo data</strong>
          <span className="ml-1 text-muted-foreground">
            {status === "mock"
              ? error
                ? `Backend unreachable (${error}). Showing offline sample creatures.`
                : "Backend not configured — set VITE_API_BASE_URL to load real species."
              : "Could not load data from the server."}
          </span>
        </div>
        {onRetry && (
          <Button size="sm" variant="outline" onClick={onRetry}>
            Retry
          </Button>
        )}
      </div>
    </div>
  );
}