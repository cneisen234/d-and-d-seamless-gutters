// One long roof made of four kinds side by side. As it's scrolled into view, the snow slides as far on each as they say
// it does. Without motion, or in a browser that can't tie it to the scroll, the snow has already slid.

import type { CSSProperties, ReactNode } from "react";
import { MetalRoof, ShingleRoof } from "./drawn";
import { SmallTitle } from "./title";

/** Drawn a little past what shows, so no line appears where two of them meet. */
const WIDE = 260;
const TALL = 300;
const EAVE = 170;

type RoofKind = "seam" | "fastened" | "over" | "shingle";

const SEAMS = [26, 78, 130, 182, 234];

/** Where the metal is cut away, so what's underneath shows. */
const CUT = "M0 34L96 46L78 68L104 88L70 106L82 126L0 138Z";

/** `slides`: how far the snow comes down, out of the drawing's height. */
const KINDS: Record<RoofKind, { slides: number; roof: ReactNode }> = {
  seam: {
    slides: 136,
    roof: (
      <>
        <path d={`M0 0H${WIDE}V${EAVE}H0Z`} fill="var(--slate)" />
        <path d={SEAMS.map((x) => `M${x} 0V${EAVE}`).join("")} stroke="var(--navy)" strokeWidth="5" />
        <path d={SEAMS.map((x) => `M${x - 2.5} 0V${EAVE}`).join("")} stroke="var(--field-ink)" strokeWidth="2" />
      </>
    ),
  },
  fastened: {
    slides: 48,
    roof: (
      <>
        <MetalRoof wide={WIDE} tall={EAVE} />
        {[52, 100, 152].flatMap((y) => [0, 1, 2, 3, 4, 5].map((i) => <circle key={`${y}-${i}`} cx={i * 40 + 34} cy={y} r="2.6" fill="var(--snow)" stroke="var(--roof-dark)" />))}
      </>
    ),
  },
  over: {
    slides: 84,
    roof: (
      <>
        <g data-second-roof>
          <MetalRoof wide={WIDE} tall={EAVE} />
        </g>
        <clipPath id="under-the-metal">
          <path d={CUT} />
        </clipPath>
        <g clipPath="url(#under-the-metal)">
          <ShingleRoof wide={WIDE} tall={EAVE} />
        </g>
        <path d={CUT} fill="none" stroke="var(--field-ink)" strokeWidth="3" />
      </>
    ),
  },
  shingle: { slides: 0, roof: <ShingleRoof wide={WIDE} tall={EAVE} /> },
};

const House = () => (
  <>
    <path d={`M0 ${EAVE}H${WIDE}V287H0Z`} fill="var(--sky-dusk)" />
    <path d={[200, 224, 248, 272].map((y) => `M0 ${y}H${WIDE}`).join("")} stroke="var(--slate)" strokeWidth="1.5" opacity="0.5" />
    <path d={`M0 ${EAVE}H${WIDE}V${EAVE + 18}H0Z`} fill="var(--navy)" opacity="0.3" />
    <path d={`M0 ${EAVE}H${WIDE}V${EAVE + 9}H0Z`} fill="var(--siding)" />
    <path d={`M0 ${EAVE + 8}H${WIDE}`} stroke="var(--trim)" strokeWidth="2" />
    <path d={`M0 284C60 278 110 286 160 282C200 279 230 283 ${WIDE} 284V${TALL}H0Z`} fill="var(--snow)" />
  </>
);

/** Its two sides meet the next roof's, so until it lets go it's one sheet over all four. */
const Snow = () => (
  <>
    <path d="M0 52C34 40 62 50 96 44C136 37 170 50 204 44C226 41 244 47 260 52V146L232 154L196 147L158 157L118 148L74 156L36 148L0 146Z" fill="var(--snow-shade)" />
    <path d="M0 52C34 40 62 50 96 44C136 37 170 50 204 44C226 41 244 47 260 52V134L232 142L196 135L158 145L118 136L74 144L36 136L0 134Z" fill="var(--snow)" />
    <path d="M0 74C40 66 70 76 118 69C166 62 206 75 260 74V86C206 86 168 74 118 81C72 87 42 78 0 86Z" fill="var(--snow-page)" />
    <path d="M118 136L110 112L122 96M196 135L202 118" fill="none" stroke="var(--snow-shade)" strokeWidth="2" strokeLinejoin="round" />
  </>
);

type Shown = { kind: RoofKind; name: string; snow: string; check: string };

export function RoofKinds({ roofs }: { roofs: Shown[] }) {
  return (
    <ul data-roof-kinds>
      {roofs.map(({ kind, name, snow, check }) => (
        <li key={kind}>
          <svg viewBox={`1 0 ${WIDE - 2} ${TALL - 1}`} aria-hidden="true">
            {KINDS[kind].roof}
            <House />
            <g data-sliding style={{ "--slides": `${KINDS[kind].slides}px` } as CSSProperties}>
              <Snow />
            </g>
          </svg>
          <div>
            <SmallTitle>
              <span className="sr-only">Roof: </span>
              {name}
            </SmallTitle>
            <dl>
              <dt>Snow behavior</dt>
              <dd>{snow}</dd>
              <dt>What to check first</dt>
              <dd>{check}</dd>
            </dl>
          </div>
        </li>
      ))}
    </ul>
  );
}
