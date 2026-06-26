import { lazy, Suspense, useState } from "react";
import { cn } from "@/lib/utils";
import type { Species } from "@/game/types";
import { titleCase } from "@/game/utils";
import { CreaturePortrait } from "./CreaturePortrait";
import type { ModelLoadState } from "./PokemonModelViewer";

const PokemonModelViewer = lazy(() => import("./PokemonModelViewer"));

export function CreatureShowcase({
  species,
  flipped = false,
  yaw = 0,
  cameraZoom = 1,
  modelScale = 2.1,
  className,
}: {
  species: Species;
  flipped?: boolean;
  yaw?: number;
  cameraZoom?: number;
  modelScale?: number;
  className?: string;
}) {
  const [modelState, setModelState] = useState<ModelLoadState>("loading");
  const hasModel3d = Boolean(species.model3dRef);
  const shouldShowFallback = !hasModel3d || modelState === "error";

  const assetKind =
    hasModel3d && modelState !== "error" ? "model3dRef" : species.spriteRef ? "spriteRef" : "placeholder";

  return (
    <div
      className={cn("relative h-full min-h-[300px] w-full", className)}
      data-asset-kind={assetKind}
      data-uses-3d-model={assetKind === "model3dRef"}
    >
      {hasModel3d && (
        <Suspense
          fallback={
            <div className="absolute inset-0 grid place-items-center">
              <CreaturePortrait species={species} size={180} flipped={flipped} />
            </div>
          }
        >
          <PokemonModelViewer
            key={species.model3dRef}
            model3dRef={species.model3dRef as string}
            flipped={flipped}
            yaw={yaw}
            cameraZoom={cameraZoom}
            modelScale={modelScale}
            onStateChange={setModelState}
            className={cn(modelState === "error" && "hidden")}
          />
        </Suspense>
      )}

      {shouldShowFallback && (
        <div className="absolute inset-0 grid place-items-center">
          <CreaturePortrait species={species} size={180} flipped={flipped} />
        </div>
      )}

      <span className="sr-only">
        {titleCase(species.name)} asset source:{" "}
        {assetKind === "model3dRef"
          ? "model3dRef 3D model"
          : assetKind === "spriteRef"
            ? "spriteRef 2D image"
            : "visual placeholder"}
      </span>
    </div>
  );
}
