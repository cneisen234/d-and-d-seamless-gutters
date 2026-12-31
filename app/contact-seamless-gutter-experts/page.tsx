import type { Metadata } from "next";
import { Anchor } from "@/components/button";
import { ContactForm } from "@/components/contact-form";
import { OpenStatus } from "@/components/open-status";
import { Page } from "@/components/page";
import { Rows } from "@/components/rows";
import { Section } from "@/components/section";
import { PageTitle, SmallTitle, Title } from "@/components/title";
import { TownMap } from "@/components/town-map";
import { hoursNow } from "@/data/hours";
import { business } from "@/lib/d-d-seamless-gutters";
import { ADDRESS_LINES, CALL, DIRECTIONS } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact Us for a Free Gutter Estimate",
  description: `Call ${business.phone} or send us a message for a free estimate on seamless gutters, gutter repair, leaf guards or snow bars in Mio and Northern Michigan.`,
};

const COUNTIES = ["Alcona", "Crawford", "Iosco", "Kalkaska", "Montmorency", "Ogemaw", "Oscoda", "Otsego", "Roscommon", "Alpena"];

export default async function ContactPage() {
  const hours = await hoursNow();
  return (
    <Page>
      <Section tone="page" spout="right">
        <div className="beside">
          <div className="stack">
            <PageTitle>
              Contact Our Licensed Seamless Gutter Experts <span>in Mio, Alpena, Hubbard Lake, Lewiston & Northern Michigan</span>
            </PageTitle>
            <div className="stack">
              <Title>Get in Touch</Title>
              <p>
                D & D Seamless Gutters is a fully licensed and insured gutter installation company with professional and reliable services across Northern Michigan. Our experienced seamless gutter
                experts specialize in custom installation and maintenance to help protect your home from water damage. Whether you need new gutters or to maintain your existing system, we have the
                solutions you need.
              </p>
            </div>
            <ul data-ways>
              <li>
                <SmallTitle>Phone</SmallTitle>
                <p>
                  <Anchor href={CALL}>{business.phone}</Anchor>
                </p>
              </li>
              <li>
                <SmallTitle>Hours</SmallTitle>
                <p>Monday - Saturday 8AM to 5PM</p>
                {hours && <OpenStatus hours={hours} />}
              </li>
              <li>
                <SmallTitle>Office</SmallTitle>
                <p>
                  <Anchor href={DIRECTIONS}>{ADDRESS_LINES.join(" ")}</Anchor>
                </p>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>

      <Section tone="wall" spout="left">
        <div className="beside items-center">
          <div className="stack" data-counties>
            <Title>Our Service Area</Title>
            <Rows rows={COUNTIES} />
          </div>
          <TownMap />
        </div>
      </Section>
    </Page>
  );
}
