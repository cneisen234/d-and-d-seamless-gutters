import type { ReactNode } from "react";
import { SmallTitle } from "./title";

export type Question = { asks: string; answer: ReactNode };

/** Questions that open where they stand. */
export function Faq({ questions }: { questions: Question[] }) {
  return (
    <div data-faq>
      {questions.map(({ asks, answer }) => (
        <details key={asks}>
          <summary>
            <SmallTitle>{asks}</SmallTitle>
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
