import type { ReactNode } from "react";
import { Phrases } from "./phrases";

/** Their words about one of their posts: a link once that post is on the site. */
export const PostLink = ({ to, children }: { to: string; children: string }): ReactNode => <Phrases of={[{ post: to, words: children }]} />;
