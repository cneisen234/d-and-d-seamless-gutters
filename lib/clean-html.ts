import "server-only";
import sanitize from "sanitize-html";

const STEPS_IN = ["data-indent"];

/** Someone else's HTML, with only what writing needs: nothing that runs, and no look of its own. */
export const cleanHtml = (html: string) =>
  sanitize(html, {
    allowedTags: ["p", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "a", "strong", "em", "u", "s", "br", "hr", "img"],
    allowedAttributes: { a: ["href"], img: ["src", "alt", "width", "height"], p: STEPS_IN, h2: STEPS_IN, h3: STEPS_IN, h4: STEPS_IN },
    allowedSchemes: ["https", "http", "mailto", "tel"],
    // The page's own title is its only h1.
    transformTags: { h1: "h2", b: "strong", i: "em" },
  });
