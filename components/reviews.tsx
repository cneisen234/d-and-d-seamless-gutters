import { RATING } from "@/data/reviews";
import type { Review } from "@/lib/review";
import { Anchor } from "./button";
import { Title } from "./title";

/** What people say about them on Google. Any number of reviews. The first one stands large, over the others. `linked`: with the way to all of them. */
export function Reviews({ reviews, title = "What Customers Say About Us", linked }: { reviews: Review[]; title?: string; linked?: boolean }) {
  return (
    <>
      <div className="beside items-end">
        <Title>{title}</Title>
        <p data-rating>
          <strong>{RATING.says}</strong> Based on {RATING.count} reviews
        </p>
      </div>
      <ul data-reviews>
        {reviews.map(({ name, words }) => (
          <li key={name}>
            <figure>
              <blockquote>{words}</blockquote>
              <figcaption>{name}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {linked && (
        <p>
          <Anchor href={RATING.href}>See Our Reviews on Google</Anchor>
        </p>
      )}
    </>
  );
}
