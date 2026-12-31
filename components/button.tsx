import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";

/** A link to a page of this site, a phone call, an email or another site. */
export function Anchor({ href, ...rest }: ComponentProps<"a"> & { href: string; "data-look"?: Look }) {
  return href.startsWith("/") ? <Link href={href} {...rest} /> : <a href={href} {...rest} />;
}

/** `main` is the red one with the roof's slanted end. `line` is words with a line under them. */
type Look = "main" | "line";

type Pressed = Omit<ComponentProps<"button">, "aria-label" | "aria-disabled" | "disabled"> & {
  /** What a screen reader calls it, when its own words aren't enough. It holds those words too. */
  name?: string;
  /** Pressing it does nothing. The page says why beside it. */
  off?: boolean;
  look?: Look;
};

/** Still reachable by keyboard when it's off, so whoever can't see that hears it. */
export function Button({ name, off, look, onClick, type = "button", ...rest }: Pressed) {
  return <button type={type} data-look={look} aria-label={name} aria-disabled={off} onClick={off ? (e) => e.preventDefault() : onClick} {...rest} />;
}

/** A page people go to by pressing a button, not by reading a link. */
export function ButtonLink({ href, look, onClick, children }: { href: string; look: Look; onClick?: () => void; children: ReactNode }) {
  return (
    <Anchor href={href} onClick={onClick} data-look={look}>
      {children}
    </Anchor>
  );
}
