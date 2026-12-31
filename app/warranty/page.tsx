import type { Metadata } from "next";
import { Anchor } from "@/components/button";
import { Coverage } from "@/components/coverage";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { Section } from "@/components/section";
import { Sheets } from "@/components/sheets";
import { Title } from "@/components/title";
import { PHOTOS } from "@/data/photos";
import { MATERIALS, PARTS, PDFS, WORKMANSHIP, type Guarantee } from "@/data/warranty";
import { business } from "@/lib/d-d-seamless-gutters";
import { CONTACT, LEAF_GUARDS, SNOW_BARS } from "@/lib/pages";

export const metadata: Metadata = {
  title: "25-Year Seamless Gutter Warranty",
  description: `Every D&D Seamless Gutters installation is backed by a 25-year limited warranty on materials and workmanship. Licensed and insured, License #${business.licenseNumber}.`,
};

const STAYS_UP: Guarantee = {
  words: (
    <>
      Guarantee to remain fastened to the building as long as proper precautions and recommendations are followed regarding gutter size, <Anchor href={LEAF_GUARDS}>leaf guards</Anchor>,{" "}
      <Anchor href={SNOW_BARS}>snow bars</Anchor>, and gutters can fasten directly to fascia (without wedges) made of 2x lumber in sound condition.
    </>
  ),
  on: PARTS.map(({ id }) => id),
};

const SHEETS = [
  { name: "GutterRX Warranty", photo: PHOTOS.sheetGutterRx, pdf: PDFS.gutterRx },
  { name: "Alu-Rex T\u2011Rex Warranty", photo: PHOTOS.sheetTRex, pdf: PDFS.tRex },
  { name: "HydroFlow Warranty", photo: PHOTOS.sheetHydroFlow, pdf: PDFS.hydroFlow },
];

export default function WarrantyPage() {
  return (
    <Page>
      <Section tone="page" spout="right">
        <PageTop title="Our Gutter & Gutter Guard Warranties" asks="Talk with our team today" photo={PHOTOS.blueHomeFall} />
      </Section>

      <Section tone="field" spout="left">
        <div className="beside">
          <Title>25 Year Limited Warranty</Title>
          <p>D & D Renovations, LLC, dba as D & D Seamless Gutters, warranties seamless gutter installations for a period of 25 years from the date of install. This warranty covers:</p>
        </div>
        <Coverage
          groups={[
            { name: "Material durability:", guarantees: MATERIALS },
            { name: "Workmanship Warranty", guarantees: [...WORKMANSHIP, STAYS_UP] },
          ]}
        />
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside">
          <p data-lead>
            This warranty does not cover damage caused by severe acts of nature, lack of routine maintenance, damage by others, or if a part of the system is removed and reinstalled by anyone besides
            D & D Seamless Gutters.
          </p>
          <div className="stack">
            <p>Any issues during the warranty period must be brought to the attention of D & D Seamless Gutters so we may assess the problem and cause and perform necessary repairs.</p>
            <p>
              We strive to maintain our impeccable reputation for top notch service, and this warranty is just one aspect of that commitment. If you have any concerns regarding an installation of
              ours, even if you are unsure if it is covered under warranty, please don’t hesitate to <Anchor href={CONTACT}>contact us</Anchor>!
            </p>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <Title>Leaf Guard Warranties</Title>
        <Sheets sheets={SHEETS} />
      </Section>
    </Page>
  );
}
