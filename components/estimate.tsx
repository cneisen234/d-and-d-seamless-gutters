import type { ReactNode } from "react";
import { business } from "@/lib/d-d-seamless-gutters";
import { CALL } from "@/lib/links";
import { CONTACT } from "@/lib/pages";
import { ButtonLink } from "./button";

/** The way to them: the button to the form, in the page's own words, and their phone number beside it. */
export function Estimate({ children }: { children: ReactNode }) {
  return (
    <div data-actions>
      <ButtonLink look="main" href={CONTACT}>
        {children}
      </ButtonLink>
      <ButtonLink look="line" href={CALL}>
        {business.phone}
      </ButtonLink>
    </div>
  );
}
