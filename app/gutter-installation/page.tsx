import type { Metadata } from "next";
import { Band } from "@/components/band";
import { Anchor, ButtonLink } from "@/components/button";
import { Faq, type Question } from "@/components/faq";
import { FinishPicker } from "@/components/finish-picker";
import { Gallery } from "@/components/gallery";
import { GutterShape } from "@/components/gutter-shape";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { Points } from "@/components/points";
import { RoofPhoto } from "@/components/roof-photo";
import { Section } from "@/components/section";
import { Steps, type Step } from "@/components/steps";
import { SmallTitle, Title } from "@/components/title";
import { photosNow, PHOTOS } from "@/data/photos";
import { business } from "@/lib/d-d-seamless-gutters";
import { ABOUT, CONTACT, SNOW_BARS, WARRANTY } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Seamless Gutter Installation Mio MI",
  description: "Seamless gutters formed on site to fit your home or business, installed in Mio and across Northern Michigan. Licensed, insured, 25-year limited warranty.",
};

const EVERY_SYSTEM = [
  { name: "Custom-measured on-site to fit your roofline exactly, with no seams and no weak points" },
  { name: "Pitched correctly for proper drainage even during heavy spring runoff" },
  { name: "Rated for snow and ice load common to Oscoda County and the surrounding region" },
  { name: "Reinforced at high-stress points like corners and downspout connections" },
];

const WHY_SEAMLESS = [
  { name: "Low-maintenance gutters with less debris buildup" },
  { name: "Available in a variety of materials" },
  { name: "Timely Project Completion" },
  { name: "Minimize risk of leaks due to fewer joints" },
];

const PROCESS: Step[] = [
  {
    name: "Free On-Site Inspection & Estimate.",
    words: "We evaluate your roofline, existing drainage issues, and any problem areas (overflow, erosion, ice damming) to recommend the right system for your property.",
  },
  { name: "Precise Measurement.", words: "Using professional equipment, we take exact measurements for a custom fit with the correct pitch for drainage." },
  { name: "Old Gutter Removal & Disposal.", words: "We remove and haul away your old gutters and clean up after the job." },
  {
    name: "On-Site Seamless Fabrication & Installation.",
    words:
      "Your gutters are formed on-site to your home's exact dimensions. That's what makes them \"seamless\": fewer joints means fewer leak points. We install with proper alignment and secure fastening.",
  },
  {
    name: "Final Walkthrough & Inspection.",
    words: "We inspect the completed system with you, checking alignment, pitch, and downspout placement before we consider the job done. Thorough check of entire project is done once completed.",
  },
];

const QUESTIONS: Question[] = [
  {
    asks: "How much does seamless gutter installation cost in Northern Michigan?",
    answer: (
      <>
        Cost depends on the size of your home, gutter size (5″ vs 6″), material, and linear footage needed. Pricing is typically $8–$12 per linear foot, and our average job is around $1,500.{" "}
        <Anchor href={CONTACT}>Contact us</Anchor> for a free, no-obligation quote tailored to your property.
      </>
    ),
  },
  { asks: "How long does gutter installation take?", answer: "Most residential gutter installations are completed in a single day, weather permitting." },
  {
    asks: "What’s the difference between seamless and sectional gutters?",
    answer:
      "Seamless gutters are custom-formed on-site to fit your home’s exact measurements, with far fewer seams and joints than pre-cut sectional gutters. That means less risk of leaks over time.",
  },
  {
    asks: "Do you install gutters on pole barns and commercial buildings, or just homes?",
    answer: "We install seamless gutter systems on residential homes, pole barns, barndominiums, and commercial properties throughout Northern Michigan.",
  },
  { asks: "What areas do you serve?", answer: "We proudly serve Mio, Alpena, Hubbard Lake, West Branch, Lewiston, Oscoda, Tawas City, and the surrounding Northern Michigan area." },
  { asks: "Are you licensed and insured?", answer: `Yes — D & D Seamless Gutters is a fully licensed (License #${business.licenseNumber}) and insured gutter installation company.` },
];

export default async function InstallationPage() {
  const photos = await photosNow("installation");
  return (
    <Page>
      <Section tone="page" spout="right">
        <PageTop
          asks="Get Free Gutter Estimate!"
          photo={PHOTOS.cedarRanch}
          title={
            <>
              <em>Seamless</em> Gutter Installations in Mio & Northern Michigan
            </>
          }
        />
        <div className="beside">
          <p data-lead>Seamless Gutters Built for Northern Michigan Weather</p>
          <div className="stack">
            <p>
              Gutter installation protects your home or business from water damage over the long run. D & D Seamless Gutters installs seamless gutter systems that direct rainwater away from soffits,
              siding, and foundations. We’re a licensed and insured gutter company (License #{business.licenseNumber}) serving Northern Michigan, including Mio, Lewiston, Alpena, Oscoda, Tawas City,
              Hubbard Lake, and West Branch. Our gutter systems are built to handle the region’s snow loads, spring thaw, and seasonal rainfall.
            </p>
            <p>
              Every gutter installation is backed by our <Anchor href={WARRANTY}>workmanship warranty</Anchor>.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="field" spout="left">
        <div className="beside">
          <Title>Built for Northern Michigan Weather</Title>
          <p>
            Northern Michigan winters put gutters to the test. Heavy snow loads, freeze-thaw cycles, and ice dams can cause poorly installed or low-quality gutters to pull away from the fascia, crack,
            or overflow. That leads to water damage on your foundation, siding, and landscaping.
          </p>
        </div>
        <p data-lead>That’s why we don’t install one-size-fits-all gutters. Every system we install is:</p>
        <Points points={EVERY_SYSTEM} />
        <p>Whether you’re protecting a year-round home, a seasonal cabin near the Au Sable River, or a commercial property, our gutters hold up to what Northern Michigan winters bring.</p>
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.farmhouse} shape={4 / 3} />
          <div className="stack">
            <Title>Why Choose Seamless Gutters?</Title>
            <p>
              Our seamless gutters are designed for durability and efficiency, reducing the chances of leaks and clogs. Custom-fitted to your home or business, we ensure perfect installation every
              time. D & D Seamless Gutters uses only the highest-quality materials, providing long-lasting rainwater drainage solutions to protect your property. We offer K-Style Gutters which are
              flat on the back with a decorative front, and are great for modern homes.
            </p>
          </div>
        </div>
        <Points points={WHY_SEAMLESS} />
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>Materials & Options</Title>
          <p>We install seamless gutters custom-fabricated on-site to your exact specifications:</p>
        </div>
        <div data-options>
          <div>
            <SmallTitle>Styles</SmallTitle>
            <ul>
              <li>
                <GutterShape shape="kStyle" />
                <p>
                  <strong>K-style gutters</strong> — the most popular, traditional style that mimics the look of crown molding while offering excellent drainage capacity.
                </p>
              </li>
              <li>
                <GutterShape shape="halfRound" />
                <p>
                  <strong>Half-round gutters</strong> — a classic, symmetrical look often used on historic or upscale homes
                </p>
              </li>
            </ul>
          </div>
          <div>
            <SmallTitle>Sizes</SmallTitle>
            <ul>
              <li>
                <GutterShape shape="kStyle" inches={5} />
                <p>
                  <strong>5-inch gutters</strong> — standard for most residential roofs
                </p>
              </li>
              <li>
                <GutterShape shape="kStyle" />
                <p>
                  <strong>6-inch gutters</strong> — recommended for steep rooflines or larger homes where higher water volume needs to be managed quickly (common for many Northern Michigan roof
                  pitches)
                </p>
              </li>
            </ul>
          </div>
        </div>
        <div className="beside">
          <div className="stack">
            <SmallTitle>Materials & Finishes</SmallTitle>
            <p>Aluminum and copper construction resistant to rust and corrosion</p>
            <p>
              Have a metal roof? <Anchor href={SNOW_BARS}>Ask about snow bars.</Anchor>
            </p>
          </div>
          <FinishPicker />
        </div>
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside items-center">
          <div className="stack">
            <Title>Local Experts You Can Trust</Title>
            <p>
              With many years of experience, D & D Seamless Gutters is proud to be the area’s go-to gutter installation team. Whether you need new gutters for a pole barn, barndominium, residential
              home or commercial business, we have the expertise to do the job right. Our licensed and insured team guarantees seamless installation, ensuring your gutters perform efficiently for many
              years.
            </p>
            <p>
              Learn more about our team and story on our <Anchor href={ABOUT}>About Us page</Anchor>!
            </p>
            <p>
              <Anchor href={WARRANTY}>25-year warranty</Anchor> covers workmanship as well when our suggestions are followed (gutter size, downspout placement, etc) – See our warranty page for more
              details.
            </p>
          </div>
          <RoofPhoto photo={PHOTOS.stoneFront} shape={4 / 3} />
        </div>
      </Section>

      <Section tone="page" spout="left">
        <Title>Installation Process</Title>
        <div className="beside">
          <Steps steps={PROCESS} />
          <RoofPhoto photo={PHOTOS.lift} shape={4 / 5} />
        </div>
      </Section>

      <Section tone="wall" spout="right">
        <Title>Our Gallery</Title>
        <Gallery photos={photos} label="Our Gallery" />
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.woodWall} shape={4 / 3} />
          <div className="stack">
            <Title>Protect Your Property in Northern Michigan</Title>
            <p>
              Don’t wait until it’s too late. Protect your home or business from water damage with our professional gutter installation today. Contact D & D Seamless Gutters for a free quote and to
              learn more about how we can help safeguard your property. We look forward to helping you with the gutter solutions you need!
            </p>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <Band>
          <Title>Call For Expert Rain Gutter Installation in Mio, Alpena, Hubbard Lake, Lewiston & Northern Michigan</Title>
          <ButtonLink look="main" href={CONTACT}>
            Talk with our team today
          </ButtonLink>
        </Band>
        <div className="beside">
          <div className="stack">
            <Title>FAQs on Gutter Installation</Title>
            <p>We get a ton of questions about gutter installations. Hopefully, these will help answer some of those questions for you!</p>
          </div>
          <Faq questions={QUESTIONS} />
        </div>
      </Section>
    </Page>
  );
}
