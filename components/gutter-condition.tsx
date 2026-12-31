// A run on its board, seen from the front: one that's worth repairing, and one that's past it.

import { diceFrom, round } from "@/lib/dice";
import { GutterRun } from "./drawn";

type Drawn = { runs: string[]; hangers: number[]; drips: [number, number][] };

const CONDITIONS: Record<"repair" | "replace", Drawn> = {
  /** Straight and sound. One hanger let go, so it sags there. */
  repair: {
    runs: ["M4 32H150C196 32 206 51 240 51S284 32 330 32H476"],
    hangers: [48, 142, 338, 432],
    drips: [
      [232, 74],
      [246, 85],
    ],
  },
  /** Short pieces parting at every joint, bent and rusted through. */
  replace: {
    runs: ["M4 32L112 35", "M118 44L172 47L186 58L230 52", "M237 40L352 54", "M360 44L420 37L476 41"],
    hangers: [30, 300, 442],
    drips: [
      [115, 66],
      [186, 84],
      [234, 76],
      [356, 78],
    ],
  },
};

/** Where it has rusted, as the middle of each patch. */
const RUSTED: [number, number][] = [
  [66, 38],
  [90, 42],
  [206, 60],
  [272, 50],
  [318, 56],
  [398, 44],
  [446, 44],
];

/** Rust as it eats through: specks thick in the middle of a patch and thin at its edges, some of them holes. */
function Rust() {
  const dice = diceFrom(58);
  return RUSTED.flatMap(([x, y]) =>
    Array.from({ length: 26 }, (_, i) => {
      const far = dice() * dice();
      const way = dice() * 2 * Math.PI;
      const hole = far < 0.03;
      return (
        <circle
          key={`${x}-${i}`}
          cx={round(x + Math.cos(way) * far * 34)}
          cy={round(y + Math.sin(way) * far * 11)}
          r={round(hole ? 1.6 : 0.7 + (1 - far) * dice() * 2.6)}
          fill={hole ? "var(--navy)" : "var(--leaf-brown)"}
          opacity={hole ? 1 : round(0.45 + dice() * 0.5)}
        />
      );
    }),
  );
}

export function GutterCondition({ needs }: { needs: keyof typeof CONDITIONS }) {
  const { runs, hangers, drips } = CONDITIONS[needs];
  return (
    <svg data-gutter-condition viewBox="0 0 480 104" aria-hidden="true">
      <path d="M0 6H480V46H0Z" fill="var(--siding)" />
      <path d="M0 6H480V12H0Z" fill="var(--trim)" />
      {runs.map((run) => (
        <GutterRun key={run} path={run} />
      ))}
      {needs === "replace" ? <Rust /> : <path d="M0 0h9v36h-9Z" transform="translate(250 9) rotate(24)" fill="var(--finish-soft)" stroke="var(--finish-line)" />}
      {hangers.map((x) => (
        <path key={x} d={`M${x} 14h9v36h-9Z`} fill="var(--finish-soft)" stroke="var(--finish-line)" />
      ))}
      {drips.map(([x, y]) => (
        <path key={x} d={`M${x} ${y}q6 7 0 10q-6 -3 0 -10Z`} fill="var(--glass)" />
      ))}
    </svg>
  );
}
