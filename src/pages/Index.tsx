import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ApiStatusBanner } from "@/components/game/ApiStatusBanner";
import { BattleArena } from "@/components/game/BattleArena";
import { BattleLog } from "@/components/game/BattleLog";
import { GameHeader } from "@/components/game/GameHeader";
import { IdleProgressPanel } from "@/components/game/IdleProgressPanel";
import { MoveList } from "@/components/game/MoveList";
import { ResponsiveGameLayout } from "@/components/game/ResponsiveGameLayout";
import { RewardPanel } from "@/components/game/RewardPanel";
import { SwordIcon } from "@/components/game/GameIcons";
import { useMoveset, useSpecies } from "@/game/hooks";
import type { BattleCreature, BattleLogEntry, Species } from "@/game/types";
import { computeMaxHp, titleCase } from "@/game/utils";

function makeCreature(species: Species, level: number): BattleCreature {
  const max = computeMaxHp(species, level);
  return { species, level, currentHp: max, maxHp: max, status: "idle" };
}

let logSeq = 0;
const log = (text: string, kind: BattleLogEntry["kind"] = "info"): BattleLogEntry => ({
  id: `${Date.now()}-${++logSeq}`,
  text,
  kind,
  timestamp: Date.now(),
});

const Index = () => {
  const [speciesPageIndex, setSpeciesPageIndex] = useState(0);
  const speciesPageSize = 20;
  const {
    data: speciesList,
    page: speciesPage,
    status,
    error,
    details,
    isEmpty,
    retry,
  } = useSpecies({ pagina: speciesPageIndex, tamanho: speciesPageSize });

  // Team & opponent state
  const [team, setTeam] = useState<BattleCreature[]>([]);
  const [opponent, setOpponent] = useState<BattleCreature | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [logs, setLogs] = useState<BattleLogEntry[]>([]);
  const [coins, setCoins] = useState(120);
  const [xp, setXp] = useState(40);
  const [stage, setStage] = useState(1);

  const xpToNext = 100 + stage * 50;
  const opponentIndexRef = useRef(0);

  // Seed team & first opponent once species loaded
  useEffect(() => {
    setTeam([]);
    setOpponent(null);
    setActiveId(null);
    if (!speciesList.length) return;
    const teamPool = speciesList.slice(0, Math.min(4, speciesList.length));
    const built = teamPool.map((s, i) => makeCreature(s, 5 + i));
    setTeam(built);
    setActiveId(built[0]?.species.id ?? null);
    spawnOpponent(speciesList);
    setLogs([log("A wild creature appeared!", "info")]);
  }, [speciesList]); // eslint-disable-line react-hooks/exhaustive-deps

  function spawnOpponent(pool: Species[]) {
    if (!pool.length) return;
    opponentIndexRef.current = (opponentIndexRef.current + 1) % pool.length;
    const candidate = pool[(opponentIndexRef.current + 3) % pool.length];
    setOpponent(makeCreature(candidate, 4 + Math.floor(Math.random() * 4)));
  }

  // Idle battle tick
  useEffect(() => {
    if (!team.length || !opponent) return;
    const interval = setInterval(() => {
      const active = team.find((c) => c.species.id === activeId && c.status !== "fainted")
        ?? team.find((c) => c.status !== "fainted");
      if (!active || !opponent || opponent.status === "fainted") return;

      // Player attacks opponent
      const dmg = 4 + Math.floor(Math.random() * 8) + Math.floor(active.species.baseAttack / 12);
      const newHp = Math.max(0, opponent.currentHp - dmg);
      const fainted = newHp === 0;
      setOpponent({
        ...opponent,
        currentHp: newHp,
        status: fainted ? "fainted" : "hurt",
      });
      setLogs((l) => [
        ...l.slice(-40),
        log(`${titleCase(active.species.name)} struck ${titleCase(opponent.species.name)} for ${dmg}.`, "damage"),
      ]);

      if (fainted) {
        const gainedXp = 18 + opponent.level * 4;
        const gainedCoins = 12 + Math.floor(Math.random() * 18);
        setXp((x) => {
          const total = x + gainedXp;
          if (total >= xpToNext) {
            setStage((s) => s + 1);
            setLogs((l) => [...l.slice(-40), log("Your team leveled up the area!", "reward")]);
            return total - xpToNext;
          }
          return total;
        });
        setCoins((c) => c + gainedCoins);
        setLogs((l) => [
          ...l.slice(-40),
          log(`${titleCase(opponent.species.name)} was defeated.`, "faint"),
          log(`+${gainedXp} XP · +${gainedCoins} coins`, "reward"),
        ]);
        setTimeout(() => {
          spawnOpponent(speciesList);
          setLogs((l) => [...l.slice(-40), log("A new challenger appears!", "info")]);
        }, 900);
        return;
      }

      // Opponent retaliates
      setTimeout(() => {
        const dmg2 = 3 + Math.floor(Math.random() * 6) + Math.floor(opponent.species.baseAttack / 14);
        setTeam((prev) =>
          prev.map((c) => {
            if (c.species.id !== active.species.id) return c;
            const next = Math.max(0, c.currentHp - dmg2);
            return { ...c, currentHp: next, status: next === 0 ? "fainted" : "hurt" };
          }),
        );
        setLogs((l) => [
          ...l.slice(-40),
          log(`${titleCase(opponent.species.name)} hit back for ${dmg2}.`, "damage"),
        ]);
      }, 450);
    }, 1800);

    return () => clearInterval(interval);
  }, [team, opponent, activeId, speciesList, xpToNext]);

  // Auto-heal idle when all fainted
  useEffect(() => {
    if (!team.length) return;
    if (team.every((c) => c.status === "fainted")) {
      const t = setTimeout(() => {
        setTeam((prev) => prev.map((c) => ({ ...c, currentHp: c.maxHp, status: "idle" })));
        setLogs((l) => [...l.slice(-40), log("Your team recovered at the Idle Camp.", "heal")]);
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [team]);

  const activeSpeciesId = activeId ?? team[0]?.species.id ?? null;
  const { data: moves, status: movesStatus } = useMoveset(activeSpeciesId);

  const isLoading = status === "loading" || !team.length;

  // ---- Render states ----
  const loadingState = useMemo(
    () => (
      <div className="container py-12">
        <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-card p-10 text-center">
          <div className="display animate-pulse text-lg font-bold">Summoning creatures…</div>
          <p className="mt-1 text-sm text-muted-foreground">Loading your idle adventure.</p>
        </div>
      </div>
    ),
    [],
  );

  if (status === "error") {
    return (
      <div className="min-h-screen bg-background">
        <GameHeader coins={coins} stage={stage} />
        <div className="container py-12">
          <div className="grid place-items-center rounded-3xl border border-destructive/40 bg-destructive/5 p-10 text-center">
            <h2 className="display text-xl font-bold text-destructive">Couldn't reach the server</h2>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              {error ?? "We couldn't load creatures from the backend."}
            </p>
            {!!details.length && (
              <p className="mt-2 max-w-md text-xs text-muted-foreground">{details.join(" ")}</p>
            )}
            <Button onClick={retry} className="mt-4">Try again</Button>
          </div>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-background">
        <GameHeader coins={coins} stage={stage} />
        <ApiStatusBanner status={status} error={error} details={details} onRetry={retry} />
        <div className="container py-12">
          <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <h2 className="display text-xl font-bold">No species found</h2>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              The API returned an empty page for page {speciesPage.page + 1}.
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" onClick={() => setSpeciesPageIndex(0)} disabled={speciesPage.page === 0}>
                First page
              </Button>
              <Button onClick={retry}>Reload</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ResponsiveGameLayout
      header={<GameHeader coins={coins} stage={stage} />}
      banner={<ApiStatusBanner status={status} error={error} details={details} onRetry={retry} />}
      arena={
        isLoading ? (
          loadingState
        ) : (
          <BattleArena
            player={team}
            opponent={opponent}
            activePlayerId={activeSpeciesId}
            onSelectPlayer={setActiveId}
          />
        )
      }
      main={
        <>
          <div className="rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div>
                <h2 className="display text-lg font-bold">Active moves</h2>
                <p className="text-xs text-muted-foreground">
                  {activeSpeciesId
                    ? `Selected: ${titleCase(
                        team.find((c) => c.species.id === activeSpeciesId)?.species.name ?? "—",
                      )}`
                    : "Pick a creature from your team."}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                <SwordIcon size={12} /> Auto-cast
              </span>
            </div>
            <MoveList moves={moves} loading={movesStatus === "loading"} />
          </div>

          <div className="rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
            <h2 className="display mb-2 text-lg font-bold">Battle log</h2>
            <BattleLog entries={logs} />
          </div>
        </>
      }
      side={
        <>
          <IdleProgressPanel xp={xp} xpToNext={xpToNext} coins={coins} stage={stage} />
          <div className="rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
            <h3 className="display mb-3 text-base font-bold">Idle rewards</h3>
            <RewardPanel coinsPerMin={6 + stage * 0.8} xpPerMin={9 + stage * 1.2} capturesPerHour={2 + stage * 0.5} />
          </div>
          <div className="rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
            <h3 className="display mb-2 text-base font-bold">Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="default"
                className="bg-gradient-primary hover:opacity-95"
                onClick={() => {
                  setTeam((prev) => prev.map((c) => ({ ...c, currentHp: c.maxHp, status: "idle" })));
                  setLogs((l) => [...l.slice(-40), log("Your team was fully healed.", "heal")]);
                }}
              >
                Heal team
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  spawnOpponent(speciesList);
                  setLogs((l) => [...l.slice(-40), log("Skipped to next encounter.", "info")]);
                }}
              >
                Next foe
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-gradient-card p-4 shadow-card">
            <h3 className="display mb-2 text-base font-bold">Pokedex page</h3>
            <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
              <span>
                Page {speciesPage.page + 1} of {Math.max(1, speciesPage.totalPages)}
              </span>
              <span>{speciesPage.totalItems} species</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                disabled={speciesPage.page <= 0 || status === "loading"}
                onClick={() => setSpeciesPageIndex((page) => Math.max(0, page - 1))}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                disabled={speciesPage.page + 1 >= speciesPage.totalPages || status === "loading"}
                onClick={() => setSpeciesPageIndex((page) => page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      }
    />
  );
};

export default Index;
