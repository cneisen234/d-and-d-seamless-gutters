// A guard on its gutter, as seen from the ladder: the roof's edge above, the guard, and the gutter's face below. What's
// around it follows what was picked in the chooser.

import type { ReactNode } from "react";
import type { GuardId, SituationId } from "@/data/guards";
import { diceFrom, round } from "@/lib/dice";
import { MetalRoof, ShingleRoof, Slabs } from "./drawn";

const WIDE = 320;
const TALL = 176;
const ROOF_ENDS = 78;
const LIP = 132;

/** Where a guard goes. */
const TOP = `M0 ${ROOF_ENDS}H${WIDE}V${LIP}H0Z`;

const Screws = ({ y }: { y: number }) => [40, 120, 200, 280].map((x) => <path key={x} d={`M${x - 4} ${y}l2 -3h4l2 3l-2 3h-4Z`} fill="var(--snow)" stroke="var(--trim)" />);

/** What tells one guard from another: its metal, its holes, and how it's held. */
const GUARDS: Record<GuardId, { metal: string; hole: ReactNode; size: [number, number]; held: ReactNode }> = {
  /** Large oval holes in offset rows, screwed into the fascia and into the gutter's top lip. */
  gutterRx: {
    metal: "var(--metal)",
    size: [16, 12],
    hole: <path d="M2.4 3a2.6 1.7 0 1 0 5.2 0a2.6 1.7 0 1 0 -5.2 0M10.4 9a2.6 1.7 0 1 0 5.2 0a2.6 1.7 0 1 0 -5.2 0" fill="var(--navy)" />,
    held: (
      <>
        <Screws y={ROOF_ENDS + 9} />
        <Screws y={LIP - 6} />
      </>
    ),
  },
  /** Small round holes close together, pressed with ridges, hung from the back along its whole length. */
  tRex: {
    metal: "var(--trim)",
    size: [8, 7],
    hole: <circle cx="4" cy="3.5" r="1.2" fill="var(--navy)" />,
    held: (
      <>
        <path d={`M0 ${ROOF_ENDS + 20}H${WIDE}M0 ${ROOF_ENDS + 39}H${WIDE}`} stroke="var(--siding)" strokeWidth="2.5" />
        <path d={`M0 ${ROOF_ENDS}H${WIDE}V${ROOF_ENDS + 12}H0Z`} fill="var(--siding)" />
        <Screws y={ROOF_ENDS + 7} />
      </>
    ),
  },
  /** A mesh too fine to see through, in an aluminum frame. */
  microMesh: {
    metal: "var(--siding)",
    size: [3, 3],
    hole: <path d="M0 0L3 3M3 0L0 3" stroke="var(--trim)" strokeWidth="0.7" />,
    held: (
      <>
        <path d={`M0 ${ROOF_ENDS}H${WIDE}V${ROOF_ENDS + 11}H0ZM0 ${LIP - 9}H${WIDE}V${LIP}H0Z`} fill="var(--metal)" />
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={`M${6 + i * 30} ${ROOF_ENDS + 20}h12a3 3 0 0 1 0 7h-12a3 3 0 0 1 0 -7ZM${20 + i * 30} ${ROOF_ENDS + 32}h12a3 3 0 0 1 0 7h-12a3 3 0 0 1 0 -7Z`}
            fill="var(--navy)"
            opacity="0.28"
          />
        ))}
      </>
    ),
  },
};

function Guard({ guard, id }: { guard: GuardId; id: string }) {
  const { metal, hole, size, held } = GUARDS[guard];
  return (
    <>
      <pattern id={id} width={size[0]} height={size[1]} patternUnits="userSpaceOnUse">
        {hole}
      </pattern>
      <path d={TOP} fill={metal} />
      <path d={TOP} fill={`url(#${id})`} />
      {held}
    </>
  );
}

function Needles({ many }: { many: number }) {
  const dice = diceFrom(many * 97);
  return Array.from({ length: many }, (_, i) => {
    const place = `translate(${round(24 + dice() * 280)} ${round(ROOF_ENDS + 10 + dice() * 38)}) rotate(${Math.round(dice() * 360)})`;
    return (
      <path
        key={i}
        transform={place}
        d="M0 0Q-13 -7 -24 -5M0 0Q-13 -1 -26 2M0 0Q-11 5 -21 9"
        fill="none"
        stroke={dice() > 0.4 ? "var(--needle-dry)" : "var(--needle)"}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    );
  });
}

/** Pieces of the sheet that let go. */
const SLABS = [
  { top: "M30 104L58 93L104 97L112 109L70 115L38 112Z", edge: "M38 112L70 115L112 109V118L71 125L38 121Z" },
  { top: "M172 132L196 116L240 119L262 131L228 141L188 140Z", edge: "M188 140L228 141L262 131V141L229 152L188 150L172 141V132Z" },
  { top: "M270 100L288 93L306 98L300 107L280 108Z", edge: "M280 108L300 107L306 98V105L300 115L280 116L270 108V100Z" },
  { top: "M130 100L143 96L153 101L146 107L134 107Z", edge: "M134 107L146 107L153 101V107L146 113H134L130 106V100Z" },
];

/** Snow lying on the metal roof, and what has let go of it, carried over the guard instead of into the gutter. */
const Snow = () => (
  <>
    <path d={`M0 0H${WIDE}V56L292 60L251 53L214 61L170 55L131 62L88 54L45 61L0 55Z`} fill="var(--snow-shade)" />
    <path d={`M0 0H${WIDE}V48L292 52L251 45L214 53L170 47L131 54L88 46L45 53L0 47Z`} fill="var(--snow)" />
    <Slabs slabs={SLABS} />
  </>
);

/** The gutter's face, like the one that runs the page. */
const Face = () => (
  <>
    <path d={`M0 ${LIP}H${WIDE}V${TALL}H0Z`} fill="var(--finish)" />
    <path d={`M0 ${LIP + 3}H${WIDE}`} stroke="var(--finish-light)" strokeWidth="6" />
    <path d={`M0 ${LIP + 7}H${WIDE}M0 ${LIP + 23}H${WIDE}`} stroke="var(--finish-shade)" strokeWidth="2" />
    <path d={`M0 ${LIP + 26}H${WIDE}`} stroke="var(--finish-light)" strokeWidth="3" />
    <path d={`M0 ${TALL - 1.5}H${WIDE}`} stroke="var(--finish-line)" strokeWidth="3" />
  </>
);

/** Years of weather down the face of a gutter that was already there. */
function Weathered() {
  const dice = diceFrom(23);
  return Array.from({ length: 19 }, (_, i) => (
    <path
      key={i}
      d={`M${round(8 + i * 16.6 + dice() * 9)} ${LIP + 6}v${round(9 + dice() * 28)}`}
      stroke="var(--shingle)"
      strokeWidth={round(2 + dice() * 5)}
      strokeLinecap="round"
      opacity={round(0.08 + dice() * 0.16)}
    />
  ));
}

const LIES_ON_TOP: Record<GuardId, number> = { gutterRx: 17, tRex: 22, microMesh: 6 };

export function GuardDrawing({ guard, situation }: { guard: GuardId; situation: SituationId }) {
  const fits = guard !== "tRex" || situation !== "existing";
  const id = `${guard}-${situation}`;
  return (
    <svg data-guard-drawing viewBox={`0 0 ${WIDE} ${TALL}`} aria-hidden="true">
      <linearGradient id={`${id}-shade`} x2="0" y2="1">
        <stop stopColor="var(--gutter-inside)" stopOpacity="0.42" />
        <stop offset="1" stopColor="var(--gutter-inside)" stopOpacity="0" />
      </linearGradient>
      {situation === "metal" ? <MetalRoof wide={WIDE} tall={ROOF_ENDS} /> : <ShingleRoof wide={WIDE} tall={ROOF_ENDS} />}
      {fits ? (
        <Guard guard={guard} id={id} />
      ) : (
        <>
          <path d={TOP} fill="var(--gutter-inside)" />
          <path d={`M4 ${ROOF_ENDS + 5}H${WIDE - 4}V${LIP - 5}H4Z`} fill="none" stroke="var(--field-ink)" strokeWidth="2" strokeDasharray="7 6" />
        </>
      )}
      {/* The shadow the roof's edge throws, and the light falling off up the roof. */}
      <path d={`M0 ${ROOF_ENDS}H${WIDE}V${ROOF_ENDS + 26}H0Z`} fill={`url(#${id}-shade)`} />
      <path d={`M0 ${ROOF_ENDS}H${WIDE}V0H0Z`} fill={`url(#${id}-shade)`} />
      <Face />
      {situation === "existing" && <Weathered />}
      {situation === "needles" && <Needles many={LIES_ON_TOP[guard]} />}
      {situation === "metal" && <Snow />}
      {!fits && (
        <g transform="translate(40 -22) rotate(-7 160 100) scale(0.8)">
          <Guard guard={guard} id={id} />
        </g>
      )}
    </svg>
  );
}
