"use client";

import { useState } from "react";
import { PARTS, type Guarantee } from "@/data/warranty";
import { count } from "@/lib/format";
import { Button } from "./button";
import { GutterParts } from "./gutter-parts";
import { SmallTitle } from "./title";

type Shown = { groups: { name: string; guarantees: Guarantee[] }[] };

/** Everything the warranty covers, beside a drawing of the gutters. Pick a part, and what covers it is marked. */
export function Coverage({ groups }: Shown) {
  const [picked, setPicked] = useState(PARTS[0]);
  const covers = ({ on }: Guarantee) => on.includes(picked.id);
  const found = groups.flatMap(({ guarantees }) => guarantees).filter(covers).length;

  return (
    <div data-coverage className="beside">
      <div>
        <GutterParts picked={picked.id} />
        <p id="pick-a-part">Pick a part to see what covers it.</p>
        <ul data-choices aria-labelledby="pick-a-part">
          {PARTS.map((part) => (
            <li key={part.id}>
              <Button aria-pressed={part === picked} onClick={() => setPicked(part)}>
                {part.name}
              </Button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="sr-only">
          {picked.name}: covered by {count(found, "guarantee")}
        </p>
      </div>
      <div>
        {groups.map(({ name, guarantees }) => (
          <section key={name} aria-label={name}>
            <SmallTitle>{name}</SmallTitle>
            <ul>
              {guarantees.map((guarantee, i) => (
                <li key={i} data-covers={covers(guarantee)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5L10 17.5L19 7" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  </svg>
                  <p>
                    {guarantee.words}
                    {covers(guarantee) && <span className="sr-only"> Covers: {picked.name}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
