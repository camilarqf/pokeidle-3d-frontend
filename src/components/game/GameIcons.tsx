import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = (size: number, props: IconProps) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

/** Capture sphere (original) */
export const CaptureOrbIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h6" />
    <path d="M15 12h6" />
    <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
  </svg>
);

export const BoltIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor" stroke="none" />
  </svg>
);

export const LeafIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M20 4c-9 0-15 5-15 12 0 2 1 4 3 4 7 0 12-6 12-16z" fill="currentColor" stroke="none" />
    <path d="M5 20c4-6 8-9 13-12" stroke="hsl(0 0% 100% / 0.6)" />
  </svg>
);

export const FlameIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 2c1 4 5 5 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 0z" fill="currentColor" stroke="none" />
  </svg>
);

export const DropletIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 2s7 8 7 13a7 7 0 1 1-14 0c0-5 7-13 7-13z" fill="currentColor" stroke="none" />
  </svg>
);

export const StarIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="m12 2 3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" fill="currentColor" stroke="none" />
  </svg>
);

export const ShieldIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M12 2 4 5v7c0 5 4 9 8 10 4-1 8-5 8-10V5z" fill="currentColor" stroke="none" />
  </svg>
);

export const SwordIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <path d="M14 4h6v6l-9 9-3-3z" fill="currentColor" stroke="none" />
    <path d="m6 16-3 3 2 2 3-3" />
  </svg>
);

export const CogIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1A2 2 0 1 1 4.3 17l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </svg>
);

export const CoinIcon = ({ size = 24, ...p }: IconProps) => (
  <svg {...base(size, p)}>
    <circle cx="12" cy="12" r="9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="6" fill="hsl(45 96% 75%)" stroke="none" />
    <text x="12" y="16" textAnchor="middle" fontSize="9" fontWeight="800" fill="hsl(28 80% 30%)" stroke="none">★</text>
  </svg>
);

import type { CreatureType } from "@/game/types";

export function TypeIcon({ type, size = 14 }: { type: CreatureType; size?: number }) {
  switch (type) {
    case "FIRE": return <FlameIcon size={size} />;
    case "WATER": return <DropletIcon size={size} />;
    case "GRASS": return <LeafIcon size={size} />;
    case "ELECTRIC": return <BoltIcon size={size} />;
    case "FAIRY":
    case "PSYCHIC": return <StarIcon size={size} />;
    case "STEEL":
    case "ROCK": return <ShieldIcon size={size} />;
    case "FIGHTING":
    case "DRAGON":
    case "DARK": return <SwordIcon size={size} />;
    default: return <CaptureOrbIcon size={size} />;
  }
}