// What lands on the hero's lower edge: snow, the last of it, or leaves. Drawn once, wide enough for any screen.

import type { ReactNode } from "react";
import { along, diceFrom, round } from "@/lib/dice";
import type { SeasonId } from "@/lib/seasons";

const WIDE = 2800;
const LEAVES = ["var(--leaf-red)", "var(--leaf-orange)", "var(--leaf-gold)", "var(--leaf-brown)"];

/** One soft line through every point. */
const soft = (points: [number, number][]) =>
  points
    .slice(1)
    .map(([x, y], i) => {
      const [fromX, fromY] = points[i];
      const middle = round((fromX + x) / 2);
      return `C${middle} ${fromY} ${middle} ${y} ${x} ${y}`;
    })
    .join("");

function Snow() {
  const dice = diceFrom(77);
  const drift = [...along(dice, WIDE, 70, 200), WIDE].map((x): [number, number] => [x, round(-12 - dice() * 26)]);
  return <path d={`M0 0L${drift[0].join(" ")}${soft(drift)}V0Z`} fill="var(--snow)" stroke="var(--snow-shade)" strokeWidth="1.5" />;
}

/** What's left of the snow, in patches. */
function Thaw() {
  const dice = diceFrom(31);
  return along(dice, WIDE, 210, 460).map((x) => {
    const wide = Math.round(50 + dice() * 110);
    const tall = Math.round(7 + dice() * 10);
    const top = Math.round(wide * (0.3 + dice() * 0.3));
    return <path key={x} d={`M${x} 0q${round(top / 3)} ${-tall} ${top} ${-tall}q${round((wide - top) * 0.6)} 0 ${wide - top} ${tall}Z`} fill="var(--snow)" stroke="var(--snow-shade)" strokeWidth="1.5" />;
  });
}

function Leaves() {
  const dice = diceFrom(1901);
  return along(dice, WIDE, 16, 120).map((x): ReactNode => {
    const turn = Math.round(-70 + dice() * 140);
    const size = round(0.8 + dice() * 0.6);
    const lift = round(-3 - dice() * 7);
    const place = { transform: `translate(${x} ${lift}) rotate(${turn}) scale(${size})` };
    if (dice() > 0.74) return <path key={x} {...place} d="M0 0L-15 -5M0 0L-16 0M0 0L-13 -10" stroke="var(--needle)" strokeWidth="1.5" strokeLinecap="round" />;
    return (
      <g key={x} {...place}>
        <path d="M0 6C-9 3 -11 -6 -6 -13C-4 -17 -1 -19 0 -23C1 -19 4 -17 6 -13C11 -6 9 3 0 6Z" fill={LEAVES[Math.floor(dice() * LEAVES.length)]} />
        <path d="M0 11V-18M0 -2L-5 -8M0 -2L5 -8M0 -9L-3 -13M0 -9L3 -13" fill="none" stroke="var(--leaf-vein)" />
      </g>
    );
  });
}

const EDGES: Record<SeasonId, (() => ReactNode) | null> = { winter: Snow, spring: Thaw, summer: null, fall: Leaves };

export function SeasonEdge({ season }: { season: SeasonId }) {
  const Edge = EDGES[season];
  return (
    Edge && (
      <svg data-season-edge width={WIDE} height="60" viewBox={`0 -60 ${WIDE} 60`} aria-hidden="true">
        <Edge />
      </svg>
    )
  );
}
