import { dayText } from "@/lib/dates";
import { BLOG } from "@/lib/pages";
import type { Post } from "@/lib/post";
import { Anchor } from "./button";
import { Cards } from "./cards";
import { RoofPhoto } from "./roof-photo";
import { Title } from "./title";

export const PostDay = ({ day }: { day: string }) => (
  <time data-day dateTime={day}>
    {dayText(day)}
  </time>
);

/** The newest one, large. */
export function NewestPost({ post: { slug, title, summary, photo, day } }: { post: Post }) {
  return (
    <article data-newest className="beside items-center">
      {photo && <RoofPhoto photo={photo} shape={4 / 3} />}
      <div className="stack">
        <PostDay day={day} />
        <Title>
          <Anchor href={`${BLOG}/${slug}`}>{title}</Anchor>
        </Title>
        <p>{summary}</p>
      </div>
    </article>
  );
}

/** Any number of posts, in the order they come. */
export const Posts = ({ posts }: { posts: Post[] }) => (
  <Cards
    cards={posts.map(({ slug, title, summary, photo, day }) => ({
      name: title,
      href: `${BLOG}/${slug}`,
      photo,
      about: (
        <>
          <PostDay day={day} />
          <p>{summary}</p>
        </>
      ),
    }))}
  />
);
