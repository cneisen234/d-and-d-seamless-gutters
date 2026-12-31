// Pieces that more than one drawing is made of.

import { along, diceFrom, round } from "@/lib/dice";

type Size = { wide: number; tall: number };

const RIB = 40;

/** A ribbed metal roof. */
export function MetalRoof({ wide, tall }: Size) {
  const ribs = Array.from({ length: Math.ceil(wide / RIB) }, (_, i) => RIB / 2 + i * RIB);
  return (
    <>
      <path d={`M0 0H${wide}V${tall}H0Z`} fill="var(--roof)" />
      <path d={ribs.map((x) => `M${x} 0V${tall}`).join("")} stroke="var(--roof-dark)" strokeWidth="7" />
      <path d={ribs.map((x) => `M${x - 2} 0V${tall}`).join("")} stroke="var(--roof-bright)" strokeWidth="2" />
      <path d={`M0 ${tall - 1.5}H${wide}`} stroke="var(--roof-dark)" strokeWidth="3" />
    </>
  );
}

const ROW = 26;

/** Shingles of every width and shade, each row lying over the one below it. */
export function ShingleRoof({ wide, tall }: Size) {
  const dice = diceFrom(640);
  return Array.from({ length: Math.ceil(tall / ROW) }, (_, row) => {
    const y = row * ROW;
    return (
      <g key={row}>
        <path d={`M0 ${y}H${wide}V${y + ROW}H0Z`} fill="var(--shingle)" />
        {along(dice, wide, 13, 40).map((x) => (
          <path
            key={x}
            d={`M${x} ${y}H${round(x + 10 + dice() * 26)}V${round(y + ROW - 3 + dice() * 3)}H${x}Z`}
            fill={dice() > 0.45 ? "var(--shingle-lit)" : "var(--shingle-shade)"}
            opacity={round(0.3 + dice() * 0.55)}
          />
        ))}
        <path d={`M0 ${y + ROW}H${wide}`} stroke="var(--gutter-inside)" strokeWidth="3" opacity="0.55" />
      </g>
    );
  });
}

/** A length of gutter seen from the front, along `path`. */
export const GutterRun = ({ path }: { path: string }) => (
  <g fill="none">
    <path d={path} stroke="var(--finish-line)" strokeWidth="31" />
    <path d={path} stroke="var(--finish)" strokeWidth="28" />
    <path d={path} stroke="var(--finish-light)" strokeWidth="4" transform="translate(0 -11)" />
    <path d={path} stroke="var(--finish-shade)" strokeWidth="2.5" transform="translate(0 2)" />
    <path d={path} stroke="var(--finish-light)" strokeWidth="2.5" transform="translate(0 6)" />
  </g>
);

type Slab = { top: string; edge: string };

/** Broken pieces of packed snow: the top of each, and the thickness that shows under it. */
export const Slabs = ({ slabs }: { slabs: Slab[] }) =>
  slabs.map(({ top, edge }) => (
    <g key={top}>
      <path d={edge} fill="var(--snow-shade)" />
      <path d={top} fill="var(--snow)" />
    </g>
  ));
