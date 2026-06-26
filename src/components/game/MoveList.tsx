import { cn } from "@/lib/utils";
import type { Move } from "@/game/types";
import { titleCase } from "@/game/utils";
import { TypeBadge } from "./TypeBadge";
import { ShieldIcon, StarIcon, SwordIcon } from "./GameIcons";

export function MoveList({
  moves,
  loading,
  emptyLabel = "No moves learned yet.",
}: {
  moves: Move[];
  loading?: boolean;
  emptyLabel?: string;
}) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-14 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    );
  }

  if (!moves.length) {
    return (
      <div className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
        {emptyLabel}
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {moves.map((m) => (
        <MoveRow key={m.id} move={m} />
      ))}
    </ul>
  );
}

function MoveRow({ move }: { move: Move }) {
  const Icon =
    move.category === "PHYSICAL"
      ? SwordIcon
      : move.category === "SPECIAL"
      ? StarIcon
      : ShieldIcon;
  const catCls =
    move.category === "PHYSICAL"
      ? "bg-accent/15 text-accent"
      : move.category === "SPECIAL"
      ? "bg-primary/15 text-primary"
      : "bg-muted text-muted-foreground";

  return (
    <li className="group rounded-xl border border-border bg-gradient-card p-3 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-pop">
      <div className="flex items-center justify-between gap-2">
        <span className="display truncate text-sm font-bold">{titleCase(move.name)}</span>
        <span className={cn("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase", catCls)}>
          <Icon size={10} /> {move.category}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <TypeBadge type={move.type} size="sm" />
        <span className="text-[11px] font-semibold text-muted-foreground">
          PWR <span className="text-foreground">{move.power ?? "—"}</span>
        </span>
        <span className="text-[11px] font-semibold text-muted-foreground">
          ACC <span className="text-foreground">{move.accuracy ?? "—"}</span>
        </span>
        <span className="ml-auto text-[11px] font-semibold text-muted-foreground">
          PP <span className="text-foreground">{move.pp}</span>
        </span>
      </div>
    </li>
  );
}