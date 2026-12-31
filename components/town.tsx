import { TOWNS } from "@/data/towns";
import { Anchor } from "./button";

/** A town's name, on its way to that town's page. */
export function Town({ name }: { name: string }) {
  const href = TOWNS.find((town) => town.name === name)?.href;
  return href ? <Anchor href={href}>{name}</Anchor> : name;
}
