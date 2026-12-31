import { business } from "@/lib/d-d-seamless-gutters";
import { WARRANTY } from "@/lib/pages";
import type { Photo } from "@/lib/photo";
import { Anchor } from "./button";
import { Points, type Point } from "./points";
import { RoofPhoto } from "./roof-photo";
import { Title } from "./title";

const PROMISES = [
  { name: "Licensed & Insured", words: `peace of mind on every project -MI License #${business.licenseNumber}` },
  { name: "25-Year Warranty", words: "long-lasting durability you can count on" },
  { name: "Customer-First Approach", words: "quality and service at the forefront" },
];

/** Why people choose them, as Home and other pages of theirs say it. `more`: what a town's page adds. */
export function WhyUs({ photo, more = [] }: { photo: Photo; more?: Point[] }) {
  return (
    <>
      <div className="beside items-center">
        <div className="stack">
          <Title>Why Choose Us?</Title>
          <p>
            D & D Seamless Gutters provides best value and highest quality workmanship on every project. Our team is one of the only licensed and insured gutter companies in the area, ensuring your
            installation is completed safely and professionally. And our <Anchor href={WARRANTY}>25-year limited warranty</Anchor> gives you peace of mind that your gutters will stand the test of
            time.
          </p>
          <p>
            We pride ourselves on offering only high-quality gutter systems with exceptional customer service. Our team is dedicated to providing the best gutter solutions for your home or business.
          </p>
        </div>
        <RoofPhoto photo={photo} shape={4 / 3} />
      </div>
      <Points points={[...PROMISES, ...more]} />
    </>
  );
}
