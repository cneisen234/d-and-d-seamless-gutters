import type { Metadata } from "next";
import { Anchor } from "@/components/button";
import { Cards } from "@/components/cards";
import { Estimate } from "@/components/estimate";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { Points } from "@/components/points";
import { Reviews } from "@/components/reviews";
import { RoofPhoto } from "@/components/roof-photo";
import { Section } from "@/components/section";
import { SmallTitle, Title } from "@/components/title";
import { TownMap } from "@/components/town-map";
import { YardSign } from "@/components/yard-sign";
import { hoursNow } from "@/data/hours";
import { PHOTOS } from "@/data/photos";
import { reviewsNow } from "@/data/reviews";
import { business } from "@/lib/d-d-seamless-gutters";
import { CALL, WRITE } from "@/lib/links";
import { INSTALLATION, LEAF_GUARDS, REPAIR, WARRANTY } from "@/lib/pages";

export const metadata: Metadata = {
  title: { absolute: "About D&D Seamless Gutters | Licensed in Mio, MI" },
  description: `Meet the licensed and insured seamless gutter crew based in Mio, MI (License #${business.licenseNumber}). Every installation is backed by a 25-year limited warranty.`,
};

/** Their license, on the State of Michigan's own site. */
const LICENSE = `https://aca-prod.accela.com/LARA/GeneralProperty/LicenseeDetail.aspx?LicenseeNumber=${business.licenseNumber}&LicenseeType=Residential+Builder+Company`;

const TRUST = [
  { name: "Trusted Gutter Company", words: "local experts with a proven track record" },
  { name: "Insured Gutter Services", words: "home protection and peace of mind" },
  { name: "Warrantied Installation", words: "we stand behind our work with a 25-year limited warranty", href: WARRANTY },
  { name: "Residential Builder License", words: "with the state of Michigan", href: LICENSE },
];

const WORK = [
  { name: "Seamless Gutters Installation", photo: PHOTOS.farmhouse, href: INSTALLATION },
  { name: "Leaf Guard Installation", photo: PHOTOS.gutterRx, href: LEAF_GUARDS },
  { name: "Downspout Installation", photo: PHOTOS.darkCorner, href: INSTALLATION },
  { name: "Gutter Upkeep & Maintenance", photo: PHOTOS.lakeside, href: REPAIR },
];

export default async function AboutPage() {
  const [hours, reviews] = await Promise.all([hoursNow(), reviewsNow("about")]);
  return (
    <Page>
      <Section tone="page" spout="right">
        <PageTop
          title={
            <>
              About Our Seamless Gutter Company <span>in Mio & Northern Michigan</span>
            </>
          }
          asks="Talk with our team today"
          photo={PHOTOS.logLodge}
        />
        <p>
          The D & D Seamless Gutters staff is a licensed rain gutter company serving Mio and the Greater Northern Michigan area. One of the only fully licensed gutter contractors in the area, we’re
          committed to high quality workmanship and customer satisfaction. We specialize in installation of top-quality seamless gutter installation and maintenance services to protect your home or
          business from water damage. Our experienced team of licensed gutter contractors ensures every job is completed on time with precision and care.
        </p>
      </Section>

      <Section tone="field" spout="left">
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.antonio} shape={1} />
          <div className="stack">
            <Title>Why I Founded D&D Seamless Gutters</Title>
            <p data-hello>Hey, I’m Antonio DeFlorio, the owner of D&D Seamless Gutters.</p>
            <p>
              After trying to get seamless gutters installed ourselves due to our doors and decks rotting out prematurely on our own home, we struggled to find a contractor that would return calls,
              give us an estimate, and actually complete the job. Our family has worked in flooring, tile and remodeling for years, so gutters seemed like a great service to add while being able to
              work outdoors in all the natural beauty northern Michigan offers.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside items-center">
          <div className="stack">
            <Title>What Makes Us Different?</Title>
            <p data-lead>Our passion.</p>
            <p>
              My wife, April, and I built our gutter business from nothing. It started off on weekends and late nights, until we built it up enough to go all in on doing gutters ourselves. When you
              love what you do, it never feels like work. We also wanted to excel in the areas we heard customers say they struggle with when searching for contractors, specifically communication and
              professionalism.
            </p>
            <p>
              When you call us, you get a person (our phones are staffed Monday to Saturday, 8am to 5pm), and if nobody picks up, we call you back within the hour. You also interact with employees who
              wear company shirts, drive lettered vehicles, and get professional estimates with firm project dates.
            </p>
          </div>
          <div data-planted>
            <RoofPhoto photo={PHOTOS.trailer} shape={4 / 3} />
            {hours && <YardSign hours={hours} />}
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside items-center">
          <div className="stack">
            <Title>Our Commitment to Excellence</Title>
            <p>
              For nearly a decade, D & D Seamless Gutters has delivered the highest-quality work to every customer we’ve served, and our comprehensive warranty is included on every gutter
              installation. From the initial consultation to project completion, our excellent customer service ensures all your gutter needs are met with professionalism and care.
            </p>
            <p>
              If any issues arise, our team is always available to address them promptly. Our goal has always been to offer the best solutions to protect property from the elements while enhancing
              curb appeal. The long-term durability of our seamless gutter systems provides the peace of mind that comes from knowing your home or business is protected for many years to come.
            </p>
            <p>
              We are one of very few gutter companies that are licensed, a state requirement here. We use actual employees covered by liability and comp to install projects, so there is no blaming
              subs if something happens. We offer a 25 year warranty on our installations. Many of us are family, and even the ones who aren’t have deep ties to the community. You see us at the store,
              church, and kid activities around town.
            </p>
          </div>
          <RoofPhoto photo={PHOTOS.rainChain} shape={4 / 5} />
        </div>
        <Points points={TRUST} />
      </Section>

      <Section tone="wall" spout="right">
        <Reviews reviews={reviews} title="See Our Google Reviews for Yourself!" />
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>Local Northern Michigan Experts You Can Trust</Title>
          <p>
            With many years of experience, D & D Seamless Gutters is one of the most trusted gutter companies in the region. We offer tailored gutter solutions for both residential and commercial
            properties, including pole barns and barndominiums. Our team uses the highest-quality materials, guaranteeing your gutters are durable, reliable and aesthetically pleasing.
          </p>
        </div>
        <Cards cards={WORK} />
      </Section>

      <Section tone="field" spout="right">
        <div className="beside items-center">
          <div className="stack">
            <Title>We Can’t Wait to Help!</Title>
            <p>
              Looking for a licensed rain gutter company that guarantees quality and reliability? Look no further than D & D Seamless Gutters, a reliable local contractor providing{" "}
              <Anchor href={INSTALLATION}>gutter systems</Anchor> built to last. <Anchor href={CALL}>Call</Anchor> or <Anchor href={WRITE}>email us</Anchor> for a free estimate on your project. We
              can’t wait to help you protect your property!
            </p>
            <Estimate>Contact Us</Estimate>
          </div>
          <RoofPhoto photo={PHOTOS.logPorch} shape={4 / 3} />
        </div>
      </Section>

      <Section tone="wall" spout="left">
        <div className="beside items-center">
          <div className="stack">
            <Title>Your Trusted Licensed Rain Gutter Company in Mio, Alpena, Hubbard Lake, Lewiston & Northern Michigan</Title>
            <SmallTitle>Real People on the Phone, Monday to Saturday, 8am to 5pm</SmallTitle>
            <Estimate>Talk with our team today</Estimate>
          </div>
          <TownMap />
        </div>
      </Section>
    </Page>
  );
}
