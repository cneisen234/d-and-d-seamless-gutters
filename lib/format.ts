export const number = (n: number) => n.toLocaleString("en-US");

/** "1 item", "2 items". */
export const count = (n: number, one: string) => `${number(n)} ${n === 1 ? one : `${one}s`}`;

/** What someone typed as a number: "1,200", "7.5", "-3". Null when it isn't one. */
export function numberOf(typed: string): number | null {
  const text = typed.trim();
  return /\d/.test(text) && /^-?(\d+|\d{1,3}(,\d{3})+)?(\.\d+)?$/.test(text) ? Number(text.replaceAll(",", "")) : null;
}
