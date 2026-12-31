export type Photo = {
  src: string;
  /** What's in it, for whoever can't see it. Empty only when it's decoration. */
  alt: string;
  /** What it's called on its button in a gallery, like "The kitchen". */
  name?: string;
  /** The file's own, when they're known: it shows whole, and nothing moves while it loads, until the design crops its frame. */
  width?: number;
  height?: number;
};
