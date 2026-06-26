import { cn } from "@/lib/utils";
import type { Species } from "@/game/types";
import { titleCase } from "@/game/utils";

export function CreaturePortrait({
  species,
  size = 120,
  flipped = false,
  className,
}: {
  species: Species;
  size?: number;
  flipped?: boolean;
  className?: string;
}) {
  const src = species.spriteRef || null;

  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img
          src={src}
          alt={titleCase(species.name)}
          width={size}
          height={size}
          className={cn(
            "object-contain drop-shadow-[0_8px_8px_rgba(0,0,0,0.25)]",
            flipped && "scale-x-[-1]",
          )}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
      ) : (
        <PortraitPlaceholder name={species.name} size={size} />
      )}
    </div>
  );
}

function PortraitPlaceholder({ name, size }: { name: string; size: number }) {
  const hue = Math.abs(hash(name)) % 360;
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="drop-shadow-[0_8px_8px_rgba(0,0,0,0.2)]">
      <defs>
        <radialGradient id={`g-${hue}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={`hsl(${hue} 80% 75%)`} />
          <stop offset="100%" stopColor={`hsl(${hue} 70% 50%)`} />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="85" rx="32" ry="6" fill="rgba(0,0,0,0.15)" />
      <circle cx="50" cy="52" r={r * 0.5} fill={`url(#g-${hue})`} />
      <circle cx="40" cy="48" r="5" fill="#fff" />
      <circle cx="60" cy="48" r="5" fill="#fff" />
      <circle cx="40" cy="49" r="2.5" fill="#1a1a1a" />
      <circle cx="60" cy="49" r="2.5" fill="#1a1a1a" />
      <path d="M42 62 Q50 68 58 62" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i);
  return h;
}