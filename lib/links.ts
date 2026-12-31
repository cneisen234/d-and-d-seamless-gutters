import { business } from "@/lib/d-d-seamless-gutters";

const { street, town, state, zip } = business.address;

export const ADDRESS_LINES = [street, `${town}, ${state} ${zip}`];
export const CALL = `tel:+1${business.phone.replace(/\D/g, "")}`;
export const WRITE = `mailto:${business.email}`;

/** Their name comes first, so the pin on the map shows it and not only a street number. */
export const DIRECTIONS = `https://www.google.com/maps/dir/?${new URLSearchParams({ api: "1", destination: [business.name, ...ADDRESS_LINES].join(", ") })}`;
