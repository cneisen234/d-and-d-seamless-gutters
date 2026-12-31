import { Icicles } from "./icicles";

export type Side = "left" | "right";

/** One stretch of the gutter: along the top of a section, then down its `side` into the next one's. `iced`: in winter. */
export function Run({ side, iced }: { side: Side; iced?: boolean }) {
  return (
    <div data-run={side} aria-hidden="true">
      {iced && <Icicles />}
      <span data-spout />
      <span data-gutter />
    </div>
  );
}

/** Where the run ends: the elbow at the bottom of the footer, over its splash block. */
export function RunEnd() {
  return (
    <svg data-run-end viewBox="0 0 190 110" aria-hidden="true">
      <path d="M10 110L34 84H128L140 110Z" fill="var(--stone)" />
      <path d="M34 84H128L131 90H28Z" fill="var(--stone-light)" />
      <path d="M26 104L42 91H116L122 104Z" fill="var(--stone-dark)" />
      <path d="M154 0H182V34L176 48L96 92L84 70L148 34Z" fill="var(--finish)" stroke="var(--finish-line)" strokeWidth="1.5" />
      <path d="M154 12H182M152 22L182 24M149 32L181 38M143 37L166 53M134 42L149 63M163 0V30L90 76M173 0V38L95 85" fill="none" stroke="var(--finish-shade)" strokeWidth="1.5" />
      <path d="M84 70L96 92" stroke="var(--finish-light)" strokeWidth="3" />
    </svg>
  );
}
