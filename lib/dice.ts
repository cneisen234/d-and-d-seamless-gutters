// For drawings that should look scattered and still be the same every time, so the server and the browser draw them alike.

type Dice = () => number;

/** The same throws every time, from 0 up to 1. */
export function diceFrom(seed: number): Dice {
  const MOST = 2147483647;
  let now = seed;
  return () => (now = (now * 16807) % MOST) / MOST;
}

export const round = (n: number) => Math.round(n * 10) / 10;

/** Places from 0 to `wide`, each `least` to `most` after the one before. */
export function along(dice: Dice, wide: number, least: number, most: number): number[] {
  const all: number[] = [];
  for (let x = 0; x < wide; x += least + dice() * (most - least)) all.push(round(x));
  return all;
}
