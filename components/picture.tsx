import type { CSSProperties } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/photo";

type Shown = Omit<Photo, "name" | "group"> & {
  /** How wide it is on screen, so phones don't load the big one. */
  sizes: string;
  /** For the one people see first. */
  first?: boolean;
};

export function Picture({ src, alt, width, height, sizes, first }: Shown) {
  return (
    <div data-picture style={{ "--own-shape": width && height ? width / height : undefined } as CSSProperties}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={first ? "eager" : "lazy"} />
    </div>
  );
}
