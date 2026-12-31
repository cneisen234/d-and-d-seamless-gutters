import { SmallTitle } from "./title";

export type Step = { name: string; words: string };

/** Steps in order, each one strapped to the downspout beside it. Only for a section whose spout is on the left. */
export function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol data-steps>
      {steps.map(({ name, words }) => (
        <li key={name}>
          <SmallTitle>{name}</SmallTitle>
          <p>{words}</p>
        </li>
      ))}
    </ol>
  );
}
