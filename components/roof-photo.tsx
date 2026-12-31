import type { CSSProperties } from "react";
import type { Photo } from "@/lib/photo";
import { Picture } from "./picture";

const HALF = "(min-width: 58rem) 34rem, 100vw";

/** A photo under the slope of the roof in their logo. `shape` is its width over its height. It's taken to fill half the page. */
export function RoofPhoto({ photo, shape }: { photo: Photo; shape: number }) {
  return (
    <div data-roof-photo style={{ "--shape": shape } as CSSProperties}>
      <Picture {...photo} sizes={HALF} />
    </div>
  );
}
