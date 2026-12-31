import { along, diceFrom, round } from "@/lib/dice";

const WIDE = 1320;
const TALL = 74;

/** Ice hanging off one stretch of the gutter, a long one here and there between the short ones. */
export function Icicles() {
  const dice = diceFrom(412);
  return (
    <svg data-icicles width={WIDE} height={TALL} aria-hidden="true">
      <defs>
        <linearGradient id="ice" x2="0" y2="1">
          <stop stopColor="var(--snow)" />
          <stop offset="1" stopColor="var(--ice)" />
        </linearGradient>
      </defs>
      {along(dice, WIDE, 9, 34).map((x) => {
        const long = dice() > 0.8;
        const tall = round((long ? 40 : 10) + dice() * (long ? 32 : 18));
        const wide = round(4 + tall / 9);
        return <path key={x} d={`M${x} 0H${round(x + wide)}Q${round(x + wide * 0.72)} ${round(tall * 0.45)} ${round(x + wide / 2)} ${tall}Q${round(x + wide * 0.28)} ${round(tall * 0.45)} ${x} 0Z`} fill="url(#ice)" />;
      })}
    </svg>
  );
}
