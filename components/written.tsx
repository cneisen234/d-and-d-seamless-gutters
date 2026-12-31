import { cleanHtml } from "@/lib/clean-html";

/** What someone wrote in an editor. */
export const Written = ({ html }: { html: string }) => <div data-written dangerouslySetInnerHTML={{ __html: cleanHtml(html) }} />;
