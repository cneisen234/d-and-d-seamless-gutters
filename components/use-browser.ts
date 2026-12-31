import { useSyncExternalStore } from "react";

const neverChanges = () => () => {};

/** What only the browser knows. `first` is used on the server and for the moment before the browser has looked. */
export const useBrowser = <T extends string | boolean | undefined>(look: () => T, first: T) => useSyncExternalStore(neverChanges, look, () => first);
