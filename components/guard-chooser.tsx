"use client";

import { useState } from "react";
import { GUARDS, SITUATIONS, type Fit } from "@/data/guards";
import { Button } from "./button";
import { GuardDrawing } from "./guard-drawing";
import { SmallTitle } from "./title";

const MARKS: Record<Fit, { says: string; draws: string }> = {
  yes: { says: "Fits", draws: "M5 12.5L10 17.5L19 7" },
  partly: { says: "Fits, with a limit", draws: "M5 12H19" },
  no: { says: "Doesn’t fit", draws: "M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" },
};

/** Pick what's at your place, and see how each guard does there. All the answers stand in one spot, so nothing moves. */
export function GuardChooser() {
  const [picked, setPicked] = useState(SITUATIONS[0]);
  return (
    <div data-chooser>
      <ul data-choices>
        {SITUATIONS.map((situation) => (
          <li key={situation.id}>
            <Button aria-pressed={situation === picked} onClick={() => setPicked(situation)}>
              {situation.name}
            </Button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="sr-only">
        {picked.name}: {GUARDS.map(({ id, name }) => `${name}: ${MARKS[picked.fits[id].fit].says}.`).join(" ")}
      </p>
      <div data-answers>
        {SITUATIONS.map(({ id, fits }) => (
          <ul key={id} data-shown={id === picked.id}>
            {GUARDS.map((guard) => {
              const { fit, why } = fits[guard.id];
              return (
                <li key={guard.id} data-fit={fit}>
                  <GuardDrawing guard={guard.id} situation={id} />
                  <svg data-fit-mark viewBox="0 0 24 24" aria-hidden="true">
                    <path d={MARKS[fit].draws} fill="none" stroke="currentColor" strokeWidth="3" />
                  </svg>
                  <SmallTitle>{guard.name}</SmallTitle>
                  <strong>{MARKS[fit].says}</strong>
                  <p>{why}</p>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
