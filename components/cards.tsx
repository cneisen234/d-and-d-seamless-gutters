import type { ReactNode } from "react";
import type { Photo } from "@/lib/photo";
import { Anchor } from "./button";
import { Picture } from "./picture";
import { SmallTitle } from "./title";

type Card = { name: string; photo?: Photo; about?: ReactNode; href?: string };

/** Three or four things side by side, each a photo cut on the roof's slope over its name and what there is to know. */
export function Cards({ cards }: { cards: Card[] }) {
  return (
    <ul data-cards>
      {cards.map(({ name, photo, about, href }) => (
        <li key={name}>
          {photo && <Picture {...photo} sizes="(min-width: 58rem) 24rem, 100vw" />}
          <SmallTitle>{href ? <Anchor href={href}>{name}</Anchor> : name}</SmallTitle>
          {about}
        </li>
      ))}
    </ul>
  );
}
