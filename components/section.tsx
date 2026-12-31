import type { ReactNode } from "react";
import { Run, type Side } from "./run";

/** A part of the page, with the run along its top and down one side. The next section's `spout` is on the other side. */
export function Section({ tone, spout, iced, children }: { tone: "wall" | "page" | "field"; spout: Side; iced?: boolean; children: ReactNode }) {
  return (
    <section data-section={spout} data-tone={tone}>
      <Run side={spout} iced={iced} />
      {children}
    </section>
  );
}
