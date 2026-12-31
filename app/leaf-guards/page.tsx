import type { Metadata } from "next";
import { Band } from "@/components/band";
import { Anchor, ButtonLink } from "@/components/button";
import { Cards } from "@/components/cards";
import { Estimate } from "@/components/estimate";
import { Faq, type Question } from "@/components/faq";
import { GuardChooser } from "@/components/guard-chooser";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { RoofPhoto } from "@/components/roof-photo";
import { Section } from "@/components/section";
import { Title } from "@/components/title";
import { GUARDS, type Guard } from "@/data/guards";
import { PHOTOS } from "@/data/photos";
import { business } from "@/lib/d-d-seamless-gutters";
import { CONTACT, INSTALLATION, REPAIR, SNOW_BARS } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Leaf Guards in Mio & Northern MI",
  description: "Leaf guards installed over seamless gutters in Mio and across Northern Michigan. Keep leaves and pine needles out and spend less time on the ladder.",
};

const AboutGuard = ({ facts, bestFor, guarantee }: Guard) => (
  <>
    <p>
      <strong>Best For:</strong> {bestFor}
    </p>
    <ul data-facts>
      {facts.map((fact) => (
        <li key={fact}>{fact}</li>
      ))}
    </ul>
    <p data-guarantee>{guarantee}</p>
  </>
);

const REASONS = [
  {
    name: "Block Leaves & Pine Needles",
    photo: PHOTOS.meshRoofline,
    about: (
      <p>
        Northern Michigan’s maple, oak, and pine drop everything into open gutters. Our leaf guards keep leaves, “helicopters,” and pine needles out — so water flows freely instead of pooling and
        rotting your fascia.
      </p>
    ),
  },
  {
    name: "Stop Clogs & Overflow",
    photo: PHOTOS.guardCorner,
    about: (
      <p>
        Clogged gutters send water over the edge and down your foundation. Quality gutter guards keep the channel clear, protecting your roofline, siding, and basement from expensive water damage
        year-round.
      </p>
    ),
  },
  {
    name: "Less Cleaning, Snow & Ice Ready",
    photo: PHOTOS.van,
    about: (
      <p>
        Stop climbing ladders every fall. Our guards cut gutter cleaning to a rare touch-up and are built for Northern Michigan winters — deflecting snow and ice so your gutters survive the season,
        even on metal roofs.
      </p>
    ),
  },
];

const QUESTIONS: Question[] = [
  {
    asks: "Do leaf guards really stop me from cleaning gutters altogether?",
    answer:
      "It depends on the option. Leaf Screens still need occasional cleaning every few years. GutterRX, Micro Mesh and LeaFree are built for near-zero maintenance but may need the tops brushed off occasionally depending on tree cover.",
  },
  { asks: "Do you install leaf guards on existing gutters, or only new installations?", answer: "We install leaf guards on both new gutter systems and gutters you already have." },
  {
    asks: "Will leaf guards work with heavy snow and ice?",
    answer: (
      <>
        Yes. All the systems we install are rated for Northern Michigan winters, including snow load and ice buildup. On a metal roof, pair them with <Anchor href={SNOW_BARS}>snow bars</Anchor>.
      </>
    ),
  },
  { asks: "What areas do you serve for leaf guard installation?", answer: "We serve Mio, Alpena, Hubbard Lake, Lewiston, West Branch, and the surrounding Northern Michigan area." },
  {
    asks: "If my gutters need repair, do I need a separate visit?",
    answer: (
      <>
        No. If we spot a repair need while installing leaf guards (or vice versa), we’ll flag it during the same estimate. See our <Anchor href={REPAIR}>Gutter Repair page</Anchor> for repair-specific
        details.
      </>
    ),
  },
];

export default function LeafGuardsPage() {
  return (
    <Page>
      <Section tone="page" spout="right">
        <PageTop title="Leaf Guards in Mio, MI & Northern Michigan" asks="Get A Free Leaf Guard Estimate!" photo={PHOTOS.meshGuard} />
        <div className="beside">
          <p data-lead>Leaf Guards and How They Can Help!</p>
          <p>
            Clogged gutters lead to water damage, ice dams, and pest problems. D & D Seamless Gutters installs leaf guard systems that keep debris out so your gutters can do their job year-round.
            We’re a licensed and insured gutter contractor (License #{business.licenseNumber}) serving Mio, Alpena, Lewiston, Hubbard Lake, West Branch, and the surrounding Northern Michigan area.
          </p>
        </div>
      </Section>

      <Section tone="wall" spout="left">
        <div className="beside">
          <Title>Leaf Guard Options We Carry</Title>
          <p>
            We offer a range of solutions to fit your property’s specific debris challenges and budget. GutterRX and T-Rex are our most popular choices, providing an excellent balance of performance
            and value. Micro Mesh is also a highly requested, premium option for maximum debris filtration and heavy pine needles. We will assess all aspects of your situation, and give you our
            professional opinion based on the environment, budget, and level of maintenance you are comfortable with.
          </p>
        </div>
        <Cards cards={GUARDS.map((guard) => ({ name: guard.name, photo: guard.photo, about: <AboutGuard {...guard} /> }))} />
      </Section>

      <Section tone="field" spout="right">
        <div className="beside">
          <Title>Not sure which fits your property?</Title>
          <div className="stack">
            <p>We’ll walk your roofline during your free estimate and recommend the option that best matches your tree cover, roof type, and budget.</p>
            <Estimate>Talk with our team today</Estimate>
          </div>
        </div>
        <GuardChooser />
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>Why Add Leaf Guards to Your Gutters?</Title>
          <p>
            D & D Seamless Gutters is a licensed rain gutter company serving Mio and the Northern Michigan area. One of the only fully licensed gutter contractors in the area, we’re committed to high
            quality materials, workmanship and customer satisfaction. We specialize in top-quality seamless gutter installation and maintenance to protect your home or business from water damage. Our
            experienced team of licensed gutter contractors ensures every job is completed on time with precision and care.
          </p>
        </div>
        <Cards cards={REASONS} />
      </Section>

      <Section tone="wall" spout="right">
        <Band>
          <Title>Get Leaf Guards in Mio, Alpena, Hubbard Lake, Lewiston & Northern Michigan TODAY!</Title>
          <ButtonLink look="main" href={CONTACT}>
            Talk with our team today
          </ButtonLink>
        </Band>
        <div className="beside items-center">
          <div className="stack">
            <Title>Prevent Gutter Damage</Title>
            <p>
              Broken or clogged gutters can lead to costly water damage. Our gutter guard installation and gutter repair services protect your home or business from potential issues. Our solutions
              prevent clogs, maintain the integrity of your system, and extend the life of your gutters so you can avoid frequent cleaning and more expensive repair.
            </p>
          </div>
          <RoofPhoto photo={PHOTOS.perforatedGuard} shape={4 / 3} />
        </div>
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.grayTan} shape={4 / 3} />
          <div className="stack">
            <Title>In Need of New Gutters?</Title>
            <p>
              Inform us of any specific concerns or requirements you may have before we begin. Same-day estimates, installations typically completed within 1 day, and we back every installation with a
              25-year warranty. We aim to provide the very best quality at a great price, keeping you fully apprised of any issues found along the way.
            </p>
            <p>
              <Anchor href={INSTALLATION}>Learn more About Gutter Installations</Anchor>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <div className="stack">
            <Title>FAQs on Leaf Guards</Title>
            <p>We get a ton of questions about leaf guards, hopefully these will help answer some of those questions for you!</p>
          </div>
          <Faq questions={QUESTIONS} />
        </div>
        <div className="beside items-center">
          <div className="stack">
            <Title>Contact Us Today!</Title>
            <p>
              Need help with gutter repair and leaf guards? Contact D & D Seamless Gutters today to <Anchor href={CONTACT}>schedule a service</Anchor> or get a free quote. We’re here to help keep your
              gutters in top shape!
            </p>
            <ButtonLink look="main" href={CONTACT}>
              Contact Our Team
            </ButtonLink>
          </div>
          <RoofPhoto photo={PHOTOS.brickFront} shape={4 / 3} />
        </div>
      </Section>
    </Page>
  );
}
