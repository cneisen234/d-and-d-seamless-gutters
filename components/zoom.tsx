"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/photo";
import { Button } from "./button";
import { useDialog } from "./use-dialog";

/** Until the file's own size is known. The photo keeps its own shape either way. */
const FULL = { width: 1600, height: 1200 };

/** Press a photo to see all of it, as large as the screen. A press anywhere beside it closes it. */
export function Zoom({ photo: { src, alt, width = FULL.width, height = FULL.height }, children }: { photo: Photo; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const dialog = useDialog(open, close);
  return (
    <>
      <Button name={`View larger: ${alt}`} data-zoom onClick={() => setOpen(true)}>
        {children}
      </Button>
      <dialog {...dialog} data-full aria-label={alt} aria-modal="true">
        {open && (
          <>
            <Button onClick={close}>Close</Button>
            <Image src={src} alt={alt} width={width} height={height} sizes="100vw" loading="eager" />
          </>
        )}
      </dialog>
    </>
  );
}
