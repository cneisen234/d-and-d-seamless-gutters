import type { ComponentProps } from "react";
import type { Link, MenuItem } from "@/lib/pages";
import { Anchor } from "./button";

export type Category = Extract<MenuItem, { kind: "category" }>;

/** A page in a menu, marked when it's the one in view. */
export function MenuLink({ link, here, onClick }: { link: Link; here: string; onClick?: () => void }) {
  return (
    <Anchor href={link.href} aria-current={link.href === here ? "page" : undefined} onClick={onClick}>
      {link.label}
    </Anchor>
  );
}

/** A category: a button that opens its links, never a link itself. Marked when one of its pages is in view. */
export function CategoryButton({ item, here, open, ...rest }: { item: Category; here: string; open: boolean } & Pick<ComponentProps<"button">, "ref" | "onClick">) {
  return (
    <button type="button" aria-expanded={open} data-here={item.links.some((l) => l.href === here)} {...rest}>
      {item.label}
    </button>
  );
}

/** `shown`: for the phone menu, where the links are in place before they appear. */
export function CategoryLinks({ item, here, shown, onClick }: { item: Category; here: string; shown?: boolean; onClick: () => void }) {
  return (
    <ul data-shown={shown}>
      {item.links.map((l) => (
        <li key={l.href}>
          <MenuLink link={l} here={here} onClick={onClick} />
        </li>
      ))}
    </ul>
  );
}
