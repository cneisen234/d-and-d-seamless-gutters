import type { CSSProperties } from "react";
import { TOWNS, type Place } from "@/data/towns";
import { round } from "@/lib/dice";
import { Anchor } from "./button";
import { Mark } from "./mark";

// The map's edges, and the lines below, in degrees north and west.
const NORTH = 45.5;
const SOUTH = 43.95;
const WEST = 85;
const EAST = 82.7;

/** Here a degree north is this many times as long as a degree west. */
const STRETCH = 1.406;
const WIDE = 600;
const PER_WEST = WIDE / (WEST - EAST);
const TALL = round((NORTH - SOUTH) * STRETCH * PER_WEST);

const spot = ([north, west]: Place) => [round((WEST - west) * PER_WEST), round((NORTH - north) * STRETCH * PER_WEST)];

/** A line through the places, rounded where it turns. */
function line(places: Place[]) {
  const spots = places.map(spot);
  return spots.map(([x, y], i) => {
    const next = spots[i + 1];
    if (i === 0) return `M${x} ${y}`;
    return next ? `Q${x} ${y} ${round((x + next[0]) / 2)} ${round((y + next[1]) / 2)}` : `L${x} ${y}`;
  });
}

/** Lake Huron's shore, from Hammond Bay down past Au Gres. */
const SHORE: Place[] = [
  [45.56, 84.12],
  [45.5, 84.03],
  [45.476, 83.897],
  [45.425, 83.815],
  [45.4, 83.74],
  [45.36, 83.63],
  [45.34, 83.52],
  [45.35, 83.47],
  [45.29, 83.41],
  [45.21, 83.385],
  [45.13, 83.33],
  [45.07, 83.3],
  [45.02, 83.265],
  [45.035, 83.33],
  [45.065, 83.42],
  [45.03, 83.45],
  [44.98, 83.44],
  [44.92, 83.41],
  [44.88, 83.32],
  [44.8, 83.29],
  [44.71, 83.27],
  [44.656, 83.29],
  [44.58, 83.305],
  [44.5, 83.32],
  [44.42, 83.325],
  [44.33, 83.335],
  [44.298, 83.409],
  [44.25, 83.445],
  [44.285, 83.47],
  [44.265, 83.525],
  [44.17, 83.565],
  [44.05, 83.58],
  [44.03, 83.68],
  [43.97, 83.85],
  [43.9, 83.92],
];

/** The Au Sable River, from Grayling past Mio to Oscoda. */
const AU_SABLE: Place[] = [
  [44.806, 84.75],
  [44.7, 84.725],
  [44.663, 84.711],
  [44.665, 84.65],
  [44.675, 84.55],
  [44.665, 84.45],
  [44.668, 84.35],
  [44.676, 84.25],
  [44.661, 84.15],
  [44.655, 84.05],
  [44.646, 83.95],
  [44.62, 83.845],
  [44.58, 83.828],
  [44.54, 83.798],
  [44.5, 83.79],
  [44.456, 83.75],
  [44.444, 83.65],
  [44.468, 83.55],
  [44.433, 83.45],
  [44.427, 83.35],
  [44.407, 83.32],
];

/** The water's names, each around the middle of where it stands. */
const WATER: { name: string; at: Place }[] = [
  { name: "Lake Huron", at: [45.2, 83] },
  { name: "Au Sable River", at: [44.375, 83.72] },
];

const across = (n: number, of: number) => `${round((n / of) * 100)}%`;

function placed(at: Place) {
  const [x, y] = spot(at);
  return { "--x": across(x, WIDE), "--y": across(y, TALL) } as CSSProperties;
}

/** Every town with a page of its own, where it lies around Mio. `here`: the one whose page this is. */
export function TownMap({ here }: { here?: string }) {
  return (
    <div data-map>
      <svg viewBox={`0 0 ${WIDE} ${TALL}`} aria-hidden="true">
        <path d={`M0 0H${WIDE}V${TALL}H0Z`} fill="var(--land)" />
        <path d={`${line(SHORE).join("")}V${TALL + 20}H${WIDE + 20}V-40Z`} fill="var(--snow-shade)" stroke="var(--glass)" strokeWidth="3" />
        <path d={line(AU_SABLE).join("")} fill="none" stroke="var(--sky-dusk)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {WATER.map(({ name, at }) => (
        <p key={name} style={placed(at)}>
          {name}
        </p>
      ))}
      <ul>
        {TOWNS.map(({ name, href, at, side }) => (
          <li key={name} data-side={side} style={placed(at)}>
            {!href && (
              <span aria-hidden="true">
                <Mark />
              </span>
            )}
            {href ? (
              <Anchor href={href} aria-current={name === here ? "page" : undefined}>
                {name}
              </Anchor>
            ) : (
              <b>{name}</b>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
