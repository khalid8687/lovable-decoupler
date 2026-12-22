import type { ReactNode } from "react";

const SIZE = 21;


function nearFinder(x: number, y: number) {
  const inBox = (bx: number, by: number) => x >= bx && x < bx + 8 && y >= by && y < by + 8;
  return inBox(0, 0) || inBox(SIZE - 8, 0) || inBox(0, SIZE - 8);
}

const CELLS: Array<[number, number]> = [];
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    if (nearFinder(x, y)) continue;
    const v = (x * 31 + y * 17 + ((x * y) % 7) * 5 + ((x ^ y) % 5)) % 5;
    if (v < 2) CELLS.push([x, y]);
  }
}

/** Decorative QR pattern used in the illustrations (not a scannable code). */
export function QrGlyph({ className }: { className?: string }) {
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={7} height={7} rx={1.4} />
      <rect x={x + 1} y={y + 1} width={5} height={5} rx={0.8} fill="var(--paper)" />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.6} />
    </g>
  );
  return (
    <svg
      viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`}
      className={className}
      fill="currentColor"
      role="img"
      aria-label="QR Code"
    >
      <rect x={-1} y={-1} width={SIZE + 2} height={SIZE + 2} rx={1.5} fill="var(--paper)" />
      {finder(0, 0)}
      {finder(SIZE - 7, 0)}
      {finder(0, SIZE - 7)}
      {CELLS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.22} />
      ))}
    </svg>
  );
}

export function PhoneFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div
      className="relative mx-auto w-full max-w-[270px] rounded-[2.4rem] border border-ink-line bg-ink p-2.5 shadow-lift"
      role="img"
      aria-label={label}
    >
      <div className="absolute left-1/2 top-4 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-ink" />
      <div className="flex h-[500px] flex-col overflow-hidden rounded-[1.9rem] bg-background pt-9 text-foreground">
        {children}
      </div>
    </div>
  );
}

