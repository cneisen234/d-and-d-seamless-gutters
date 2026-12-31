import { Anchor } from "./button";

export type Point = { name: string; words?: string; href?: string };

/** Short points side by side, each under its own line. */
export function Points({ points }: { points: Point[] }) {
  return (
    <ul data-points>
      {points.map(({ name, words, href }) => (
        <li key={name}>
          <strong>{href ? <Anchor href={href}>{name}</Anchor> : name}</strong>
          {words && <p>{words}</p>}
        </li>
      ))}
    </ul>
  );
}
