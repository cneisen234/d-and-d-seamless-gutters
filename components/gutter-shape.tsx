// Gutters cut through, seen from the end: the shapes they install, against the board they hang on.

const SHAPES = {
  /** Flat on the back, with a front like crown molding. */
  kStyle: "M20 14V96H86C86 84 92 78 101 72C112 65 118 55 118 42V16H108",
  /** Half a circle, with a rolled front edge. */
  halfRound: "M20 14V44A49 49 0 0 0 118 44V24A5 5 0 1 0 108 24",
};

const LARGEST = 6;

/** `inches`: how wide its top is. A 5-inch one is drawn smaller than a 6-inch one, as it is. */
export function GutterShape({ shape, inches = LARGEST }: { shape: keyof typeof SHAPES; inches?: number }) {
  return (
    <svg data-gutter-shape viewBox="0 0 140 112" aria-hidden="true">
      <path d="M4 2H18V110H4Z" fill="var(--siding)" />
      <g transform={`translate(20 14) scale(${inches / LARGEST}) translate(-20 -14)`}>
        <path d={SHAPES[shape]} fill="var(--snow-page)" stroke="var(--navy)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </svg>
  );
}
