import { postsNow } from "@/data/posts";
import { business } from "@/lib/d-d-seamless-gutters";
import { CALL, WRITE } from "@/lib/links";
import { BLOG } from "@/lib/pages";
import type { Phrase } from "@/lib/town-page";
import { Anchor } from "./button";

/** What a phrase says, and where it leads. */
function read(phrase: Exclude<Phrase, string>, posts: string[]): { says?: string; href?: string } {
  if ("post" in phrase) return { says: phrase.words, href: posts.includes(phrase.post) ? `${BLOG}/${phrase.post}` : undefined };
  if (!("to" in phrase)) return { says: phrase.words };
  if (phrase.to === "call") return { says: business.phone, href: CALL };
  if (phrase.to === "write") return { says: business.email, href: WRITE };
  return { says: phrase.words, href: phrase.to };
}

/** Their words, with every link in its place. */
export async function Phrases({ of }: { of: Phrase[] }) {
  const posts = (await postsNow()).map((p) => p.slug);
  return of.map((phrase, i) => {
    if (typeof phrase === "string") return phrase;
    const { says, href } = read(phrase, posts);
    const words = phrase.bold ? <strong>{says}</strong> : says;
    return href ? (
      <Anchor key={i} href={href}>
        {words}
      </Anchor>
    ) : (
      <span key={i}>{words}</span>
    );
  });
}
