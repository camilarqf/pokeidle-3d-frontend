import { Button } from "@/components/ui/button";
import type { ApiStatus } from "@/game/hooks";

export function ApiStatusBanner({
  status,
  error,
  details,
  onRetry,
}: {
  status: ApiStatus;
  error?: string | null;
  details?: string[];
  onRetry?: () => void;
}) {
  if (status === "live" || status === "loading") return null;

  const message =
    status === "mock"
      ? error
        ? `Backend unreachable (${error}). Showing offline sample creatures.`
        : "Backend not configured. Set VITE_API_BASE_URL to load real species."
      : "Could not load data from the server.";

  return (
    <div role="status" className="container mt-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-secondary/40 bg-secondary/15 px-3 py-2 text-sm text-secondary-foreground">
        <div>
          <strong className="font-bold">Demo data</strong>{" "}
          <span className="text-muted-foreground">{message}</span>
          {!!details?.length && (
            <span className="ml-1 text-muted-foreground">{details.join(" ")}</span>
          )}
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
