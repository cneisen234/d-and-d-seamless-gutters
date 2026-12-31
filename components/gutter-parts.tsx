// The corner of a house with its gutters up, every part of them drawn on its own. The one picked turns red.

import type { ReactNode } from "react";
import type { PartId } from "@/data/warranty";
import { GutterRun, ShingleRoof } from "./drawn";

const WIDE = 560;
const TALL = 410;

const House = () => (
  <>
    <path d={`M0 0H${WIDE}V${TALL}H0Z`} fill="var(--snow-shade)" />
    <path d={`M0 372H376L${WIDE} 344V${TALL}H0Z`} fill="var(--sky-dusk)" />
    <path d="M56 140H376V376H56Z" fill="var(--snow-wall)" />
    <path d="M376 140L520 172V350L376 376Z" fill="var(--line)" />
    <path d={Array.from({ length: 12 }, (_, i) => `M56 ${168 + i * 18}H376L520 ${193 + i * 14}`).join("")} fill="none" stroke="var(--siding)" opacity="0.7" />
    <path d="M104 206H176V290H104ZM212 206H284V290H212Z" fill="var(--sky-dusk)" stroke="var(--snow)" strokeWidth="8" />
    <path d="M140 206V290M104 248H176M248 206V290M212 248H284" stroke="var(--snow)" strokeWidth="4" />
    <path d="M420 218L474 226V292L420 298Z" fill="var(--slate)" stroke="var(--snow)" strokeWidth="6" />
    <path d="M56 146H376L520 180V194L376 164H56Z" fill="var(--navy)" opacity="0.22" />
    <clipPath id="over-the-gutters">
      <path d="M26 122L122 26H298L384 122Z" />
    </clipPath>
    <g clipPath="url(#over-the-gutters)">
      <ShingleRoof wide={400} tall={122} />
    </g>
    <path d="M384 122L298 26L544 156Z" fill="var(--shingle-shade)" />
    <path d="M26 122L122 26H298L384 122M298 26L544 156" fill="none" stroke="var(--gutter-inside)" strokeWidth="3" strokeLinejoin="round" />
  </>
);

const Pipe = ({ path }: { path: string }) => (
  <g fill="none" strokeLinejoin="round">
    <path d={path} stroke="var(--finish-line)" strokeWidth="23" />
    <path d={path} stroke="var(--finish)" strokeWidth="20" />
    <path d={path} stroke="var(--finish-light)" strokeWidth="3" transform="translate(-5 0)" />
    <path d={path} stroke="var(--finish-shade)" strokeWidth="2" transform="translate(4 0)" />
  </g>
);

const Plate = ({ path }: { path: string }) => <path d={path} fill="var(--finish-soft)" stroke="var(--finish-line)" strokeWidth="2" strokeLinejoin="round" />;

/** In the order they lie over each other. */
const DRAWN: { id: PartId; drawing: ReactNode }[] = [
  { id: "coil", drawing: <GutterRun path="M30 133H384L542 169" /> },
  {
    id: "hangers",
    drawing: <Plate path="M88 117h9v32h-9ZM160 117h9v32h-9ZM232 117h9v32h-9ZM300 117h9v32h-9ZM430 128l9 2v32l-9 -2ZM492 142l9 2v32l-9 -2Z" />,
  },
  { id: "caps", drawing: <Plate path="M34 116H20C19 130 22 136 26 140L28 150H34ZM538 152L552 155C553 170 550 176 546 179L544 187L538 185Z" /> },
  { id: "corners", drawing: <Plate path="M372 116H385L398 120V153L385 149H372Z" /> },
  {
    id: "downspouts",
    drawing: (
      <>
        <Pipe path="M348 192V340" />
        <Plate path="M334 226h28v8h-28ZM334 296h28v8h-28Z" />
      </>
    ),
  },
  {
    id: "elbows",
    drawing: (
      <>
        <Pipe path="M328 149V160L348 184V200" />
        <Pipe path="M348 330V346L318 366" />
      </>
    ),
  },
];

export function GutterParts({ picked }: { picked: PartId }) {
  return (
    <svg viewBox={`0 0 ${WIDE} ${TALL}`} aria-hidden="true">
      <House />
      {DRAWN.map(({ id, drawing }) => (
        <g key={id} data-part={id === picked ? "picked" : undefined}>
          {drawing}
        </g>
      ))}
    </svg>
  );
}
