"use client";

import { useId, useState } from "react";
import { FINISHES, type Finish } from "@/data/finishes";
import { Button } from "./button";
import { useBrowser } from "./use-browser";

const FIRST: Finish = "white";

const wear = (finish: Finish) => {
  document.documentElement.dataset.finish = finish;
};

/** Picks the gutter's color, and the whole run wears it. */
export function FinishPicker() {
  const label = useId();
  const worn = useBrowser(() => (document.documentElement.dataset.finish ?? FIRST) as Finish, FIRST);
  const [picked, setPicked] = useState<Finish | null>(null);
  const now = picked ?? worn;

  const pick = (finish: Finish) => {
    wear(finish);
    setPicked(finish);
  };

  return (
    <div>
      <p id={label}>A range of 50 color finishes to match your home or business exterior</p>
      <ul data-finishes aria-labelledby={label}>
        {FINISHES.map(({ id, name }) => (
          <li key={id}>
            <Button aria-pressed={id === now} onClick={() => pick(id)}>
              <span data-finish={id} aria-hidden="true" />
              {name}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
