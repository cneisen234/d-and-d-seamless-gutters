import type { ReactNode } from "react";
import { business } from "@/lib/d-d-seamless-gutters";
import type { Photo } from "@/lib/photo";
import { Estimate } from "./estimate";
import { RoofPhoto } from "./roof-photo";
import { PageTitle } from "./title";

/** How a service's page begins: its title, the way to them, and a photo of the work. `asks`: the button's words. */
export function PageTop({ title, asks, photo }: { title: ReactNode; asks: string; photo: Photo }) {
  return (
    <div className="beside items-center">
      <div className="stack">
        <PageTitle>{title}</PageTitle>
        <Estimate>{asks}</Estimate>
        <p>{business.license}</p>
      </div>
      <RoofPhoto photo={photo} shape={4 / 3} />
    </div>
  );
}
