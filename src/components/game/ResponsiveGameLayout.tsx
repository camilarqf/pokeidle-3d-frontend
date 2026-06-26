import type { ReactNode } from "react";

export function ResponsiveGameLayout({
  header,
  banner,
  arena,
  main,
  side,
}: {
  header: ReactNode;
  banner?: ReactNode;
  arena: ReactNode;
  main: ReactNode;
  side: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background pb-10">
      {header}
      {banner}
      {arena}
      <div className="container mt-4 grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">{main}</div>
        <aside className="space-y-4">{side}</aside>
      </div>
    </div>
  );
}