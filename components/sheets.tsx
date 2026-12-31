import type { Photo } from "@/lib/photo";
import { Picture } from "./picture";
import { SmallTitle } from "./title";

type Sheet = { name: string; photo: Photo; pdf: string };

/** Papers side by side, each with its own PDF to save. */
export function Sheets({ sheets }: { sheets: Sheet[] }) {
  return (
    <ul data-sheets>
      {sheets.map(({ name, photo, pdf }) => (
        <li key={name}>
          <Picture {...photo} sizes="(min-width: 58rem) 22rem, 100vw" />
          <SmallTitle>{name}</SmallTitle>
          <a data-look="line" href={pdf} download={`${name}.pdf`} aria-label={`Download ${name}`}>
            Download
          </a>
        </li>
      ))}
    </ul>
  );
}
