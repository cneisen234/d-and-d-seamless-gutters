"use client";

import { useId, useState } from "react";
import { wholeNumber } from "@/lib/checks";
import { number } from "@/lib/format";
import { NumberBox } from "./boxes";

/** What they say snow bars typically run, in dollars a foot. */
const A_FOOT = 6;

const FEET = wholeNumber("the feet", { least: 1, most: 1000 });
const ROWS = wholeNumber("the rows", { least: 1, most: 10 });

type Check = typeof FEET;

const valueOf = (check: Check, typed: string) => {
  const read = check.read(typed);
  return "value" in read ? read.value : null;
};

/** What it would typically come to, worked out as they type. */
export function SnowBarCost() {
  const id = useId();
  const [feet, setFeet] = useState("40");
  const [rows, setRows] = useState("1");

  const box = (name: string, check: Check, typed: string, onType: (typed: string) => void) => {
    const read = check.read(typed);
    return { id: `${id}-${name}`, name, check, typed, onType, problem: "problem" in read ? read.problem : undefined };
  };

  const long = valueOf(FEET, feet);
  const many = valueOf(ROWS, rows);

  return (
    <div data-cost>
      <NumberBox box={box("feet", FEET, feet, setFeet)} label="Feet of roof edge" />
      <NumberBox box={box("rows", ROWS, rows, setRows)} label="Rows" help="Most buildings need one row." />
      <p>
        Typically about <output htmlFor={`${id}-feet ${id}-rows`}>{long && many ? `$${number(long * many * A_FOOT)}` : "—"}</output>
      </p>
    </div>
  );
}
