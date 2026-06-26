import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import type { BattleLogEntry } from "@/game/types";

const KIND_CLS: Record<BattleLogEntry["kind"], string> = {
  info: "text-muted-foreground",
  damage: "text-destructive",
  heal: "text-hp-high",
  reward: "text-secondary-foreground",
  faint: "text-destructive font-bold",
};

export function BattleLog({ entries }: { entries: BattleLogEntry[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [entries]);

  return (
    <div
      ref={scrollRef}
      className="h-40 overflow-y-auto rounded-xl border border-border bg-card/60 p-3 text-sm leading-relaxed"
    >
      {entries.length === 0 ? (
        <div className="grid h-full place-items-center text-xs text-muted-foreground">
          Battle log is empty.
        </div>
      ) : (
        <ul className="space-y-1">
          {entries.map((e) => (
            <li key={e.id} className={cn("animate-pop-in", KIND_CLS[e.kind])}>
              <span className="mr-2 text-[10px] tabular-nums text-muted-foreground">
                {new Date(e.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </span>
              {e.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}