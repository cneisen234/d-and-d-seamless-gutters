"use client";

import type { ComponentProps, ReactNode } from "react";
import type { Amount, Check, Choice, Words } from "@/lib/checks";
import { numberOf } from "@/lib/format";
import { Button } from "./button";
import type { BoxOf } from "./form";

type Named = {
  label: string;
  /** What the browser may fill in, like "name". */
  fills?: string;
  /** Stands under the label, for what the label can't say. */
  help?: string;
};

type Any = BoxOf<Check>;

const helpId = (box: Any) => `${box.id}-help`;
const problemId = (box: Any) => `${box.id}-problem`;

/** What screen readers need to know about a box. */
const said = (box: Any, help?: string) => ({
  "aria-required": box.check.required || undefined,
  "aria-invalid": box.problem ? true : undefined,
  "aria-describedby": [help && helpId(box), box.problem && problemId(box)].filter(Boolean).join(" ") || undefined,
});

const labelText = (box: Any, label: string) => (box.check.required ? label : `${label} (optional)`);

const Help = ({ box, help }: { box: Any; help?: string }) => help && <p id={helpId(box)}>{help}</p>;

const Problem = ({ box }: { box: Any }) => (
  <p id={problemId(box)} data-problem>
    {box.problem}
  </p>
);

function Field({ box, label, help, children }: Named & { box: Any; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={box.id}>{labelText(box, label)}</label>
      <Help box={box} help={help} />
      {children}
      <Problem box={box} />
    </div>
  );
}

/** What a phone's keyboard and the browser's own filling-in need, by what the box holds. */
const TYPES: Record<Words["kind"], Pick<ComponentProps<"input">, "type" | "inputMode" | "autoComplete" | "spellCheck" | "autoCapitalize">> = {
  text: { type: "text" },
  long: {},
  email: { type: "email", autoComplete: "email", spellCheck: false, autoCapitalize: "none" },
  phone: { type: "tel", autoComplete: "tel" },
};

/** Words of any kind: the check decides which. */
export function TextBox({ box, label, help, fills }: Named & { box: BoxOf<Check<unknown, Words>> }) {
  const shared = { id: box.id, name: box.name, value: box.typed, ...said(box, help) };
  return (
    <Field box={box} label={label} help={help}>
      {box.check.kind === "long" ? (
        <textarea {...shared} onChange={(e) => box.onType(e.target.value)} />
      ) : (
        <input {...TYPES[box.check.kind]} {...(fills && { autoComplete: fills })} {...shared} onChange={(e) => box.onType(e.target.value)} />
      )}
    </Field>
  );
}

type Chosen = Named & { box: BoxOf<Check<unknown, Choice>> };

/** One of many. */
export function ChoiceBox({ box, label, help, fills }: Chosen) {
  return (
    <Field box={box} label={label} help={help}>
      <select id={box.id} name={box.name} value={box.typed} autoComplete={fills} {...said(box, help)} onChange={(e) => box.onType(e.target.value)}>
        <option value="">Choose one</option>
        {Object.entries(box.check.choices).map(([value, words]) => (
          <option key={value} value={value}>
            {words}
          </option>
        ))}
      </select>
    </Field>
  );
}

/** A number, with a step on each side. */
export function NumberBox({ box, label, help }: Named & { box: BoxOf<Check<unknown, Amount>> }) {
  const { least, most } = box.check;
  const now = numberOf(box.typed);

  const moved = (by: number) => Math.min(most, Math.max(least, now === null ? least : now + by));
  const move = (by: number) => {
    const next = moved(by);
    if (next !== now) box.onType(String(next));
  };
  const stuck = (by: number) => now !== null && moved(by) === now;

  return (
    <Field box={box} label={label} help={help}>
      <div data-number>
        <Button name={`Less: ${label}`} off={stuck(-1)} onClick={() => move(-1)}>
          −
        </Button>
        <input
          type="text"
          // An iPhone's number keys have no minus.
          inputMode={least < 0 ? "text" : "numeric"}
          id={box.id}
          name={box.name}
          value={box.typed}
          placeholder="—"
          autoComplete="off"
          {...said(box, help)}
          onChange={(e) => box.onType(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
            e.preventDefault();
            move(e.key === "ArrowUp" ? 1 : -1);
          }}
        />
        <Button name={`More: ${label}`} off={stuck(1)} onClick={() => move(1)}>
          +
        </Button>
      </div>
    </Field>
  );
}
