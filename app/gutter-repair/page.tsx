import type { Metadata } from "next";
import { Anchor, ButtonLink } from "@/components/button";
import { Estimate } from "@/components/estimate";
import { Faq, type Question } from "@/components/faq";
import { GutterCondition } from "@/components/gutter-condition";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { Points } from "@/components/points";
import { PostLink } from "@/components/post-link";
import { RoofPhoto } from "@/components/roof-photo";
import { Rows } from "@/components/rows";
import { Section } from "@/components/section";
import { SmallTitle, Title } from "@/components/title";
import { Town } from "@/components/town";
import { PHOTOS } from "@/data/photos";
import { business } from "@/lib/d-d-seamless-gutters";
import { CALL, WRITE } from "@/lib/links";
import { CONTACT, LEAF_GUARDS, SNOW_BARS } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Gutter Repair in Northern Michigan",
  description: `Sagging, leaking or torn loose gutters repaired across Northern Michigan by a licensed gutter company based in Mio. Call D&D at ${business.phone} right away.`,
};

const PROBLEMS = [
  "Gutters pulling away from the fascia, or sagging in the middle of a run",
  "Leaks at seams, corners and end caps",
  "Gutters that overflow even when they are clean, which is usually a pitch problem",
  "Loose, bent or missing hangers and spikes",
  "Sections bent or torn by sliding snow, ice or a falling limb",
  "Downspouts that are crushed, disconnected, or dumping water against the foundation",
  "Water running behind the gutter into the fascia",
];

const REPAIR_WHEN = [
  "One or two seams are leaking",
  "The run sags in one spot",
  "Water overflows because the pitch is off",
  "A downspout is crushed or disconnected",
  "Hangers have let go but the fascia is sound",
];

const REPLACE_WHEN = [
  "Pinholes or rust along most of the run",
  "The gutter is bent or crimped over long stretches",
  "Sections are separating at joints up and down the house, which is typical of old sectional gutter",
  "The gutter is undersized for how much roof drains into it",
  "The fascia behind the gutter has rotted and will not hold a hanger",
];

const WINTER = [
  { name: "Ice weight.", words: "A gutter packed with ice carries far more load than it was hung for, and the hangers or the spikes give out." },
  { name: "Sliding snow.", words: "On a metal roof a snow slab releases all at once. It hits the front lip of the gutter and bends or tears it off. Snow bars are the fix for that." },
  { name: "Freeze and thaw at the eave.", words: "Meltwater backs up behind an ice ridge, finds a seam or a nail hole, and gets into the fascia and soffit." },
  { name: "Clogs frozen solid.", words: "A gutter that went into winter full of pine needles cannot drain at all once it freezes, so every thaw overflows." },
];

const LOCAL = [
  { name: `Licensed and insured, MI License #${business.licenseNumber}.` },
  { name: "Based in Mio, so we are not driving up from downstate to look at your house." },
  { name: "Seamless gutter rolled on site when a run has to be replaced." },
  { name: "Leaf guards and snow bars fitted by the same crew, so the cause gets addressed along with the symptom." },
];

const Phone = () => <Anchor href={CALL}>{business.phone}</Anchor>;

const QUESTIONS: Question[] = [
  {
    asks: "My gutter is pulling away from the house. Can it be fixed?",
    answer:
      "Usually yes. If the gutter is straight and the fascia behind it is solid, we rehang the run with proper hangers and reset the pitch. If the fascia has rotted it will not hold a fastener, and that has to be dealt with first. We handle straightforward fascia repairs in house when only a few sections are damaged.",
  },
  {
    asks: "Why is my gutter overflowing when it is clean?",
    answer:
      "Almost always pitch. The run is not sloping enough toward the downspout, so water pools in the middle and spills over the front edge instead of draining. Resetting the pitch is a standard repair.",
  },
  {
    asks: "Can you repair gutters in winter?",
    answer: (
      <>
        Call <Phone /> and describe the problem. Some winter repairs can be done right away. Others are better stabilized now and finished once the roof edge is clear of ice. We take repair calls all
        winter, and most are scheduled 1 to 3 weeks out.
      </>
    ),
  },
  {
    asks: "Is it cheaper to repair or replace gutters?",
    answer:
      "Repair is cheaper up front and is the right call when the gutter itself is sound and the failure is in the hangers, the seal or the pitch. Replacement costs more but ends the problem when the metal is rusted, bent, undersized or separating at joints along the house.",
  },
  {
    asks: "How long does a gutter repair take?",
    answer: "Most single run repairs are a same visit job once we are on site. Bigger jobs that involve replacing sections or downspouts take longer. We tell you the scope when we quote it.",
  },
  {
    asks: "Will a repair stop the ice problem from coming back?",
    answer: (
      <>
        A repair fixes the damage. It does not change what caused it. If sliding snow off a metal roof tore the gutter loose, <Anchor href={SNOW_BARS}>snow bars</Anchor> are what stop it happening
        again. If the gutter froze solid because it was full of pine needles, <Anchor href={LEAF_GUARDS}>leaf guards</Anchor> are what stop that.
      </>
    ),
  },
  { asks: "Do you repair gutters you did not install?", answer: "Yes. Most of our repair calls are on gutters somebody else put up." },
];

export default function RepairPage() {
  const { street, town, state, zip } = business.address;
  return (
    <Page>
      <Section tone="page" spout="right">
        <PageTop title="Gutter Repair in Northern Michigan" asks="Get Free Gutter Estimate!" photo={PHOTOS.lift} />
        <div className="beside">
          <p data-hand>By Antonio, owner of D&D Seamless Gutters, Mio, Michigan</p>
          <div className="stack">
            <p>
              D&D Seamless Gutters repairs sagging, leaking and torn loose gutters across Northern Michigan. We are a licensed gutter company based in Mio, and in most cases a repair costs a fraction
              of a replacement, so it is worth having someone look before you assume the whole run has to come off.
            </p>
            <p>
              Call <Phone /> and tell us what you are seeing. If a repair makes sense we will say so. If the gutter is past saving we will tell you that too.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="wall" spout="left">
        <div className="beside">
          <div className="stack">
            <Title>What gutter problems do you repair?</Title>
            <RoofPhoto photo={PHOTOS.logHouse} shape={4 / 3} />
          </div>
          <div className="stack">
            <Rows rows={PROBLEMS} />
            <p>We also handle straightforward fascia repairs in house when only a few sections are damaged.</p>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="right">
        <div className="beside">
          <Title>Should I repair or replace my gutters?</Title>
          <p>
            Repair usually makes sense when the gutter itself is still straight and solid and the failure is in how it is hung or sealed. Replacement usually makes sense when the metal is the problem.
          </p>
        </div>
        <div className="beside">
          <div className="stack">
            <GutterCondition needs="repair" />
            <SmallTitle>Repair is usually the right call</SmallTitle>
            <Rows rows={REPAIR_WHEN} />
          </div>
          <div className="stack">
            <GutterCondition needs="replace" />
            <SmallTitle>Replacement is usually the right call</SmallTitle>
            <Rows rows={REPLACE_WHEN} />
          </div>
        </div>
        <p>If you end up replacing, we install seamless gutter rolled on site, which removes the joints that caused most of the leaking in the first place.</p>
      </Section>

      <Section tone="field" spout="left" iced>
        <div className="beside items-end">
          <Title>Why do gutters fail in a Northern Michigan winter?</Title>
          <p data-lead>Winter does more damage to a gutter here than rain does all summer.</p>
        </div>
        <Points points={WINTER} />
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside">
          <Title>Do you do gutter repairs in the winter?</Title>
          <div className="stack">
            <p>Yes. We take repair calls through December, January and February. Repairs are added to our install routes, so most winter repairs are scheduled 1 to 3 weeks out.</p>
            <p>
              Call <Phone /> and describe the problem. Some winter repairs are straightforward. Others are better stabilized now and finished properly once the roof edge is clear.
            </p>
            <p>
              We do not do roofing, ice dam removal or heat cable installation. Our work is the gutters, downspouts, <Anchor href={LEAF_GUARDS}>leaf guards</Anchor> and{" "}
              <Anchor href={SNOW_BARS}>snow bars</Anchor>.
            </p>
            <Estimate>Talk with our team today</Estimate>
          </div>
        </div>
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.perforatedGuard} shape={4 / 3} />
          <div className="stack">
            <Title>What does gutter repair cost?</Title>
            <p data-lead>Most repairs are $250.</p>
            <p>Bigger repairs, like rehanging a run, replacing a section or replacing a downspout, usually run $500 and up.</p>
            <p>
              We quote the repair before we do it, and a repair is almost always less than replacing the run. For replacement pricing, our post on{" "}
              <PostLink to="how-much-do-seamless-gutters-cost-in-michigan">what seamless gutters cost in Michigan</PostLink> explains what drives the number.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>Where do you repair gutters?</Title>
          <p>
            We work out of Mio and cover Northern Michigan, including <Town name="Alpena" />, <Town name="Gaylord" />, <Town name="Grayling" />, <Town name="West Branch" />, <Town name="Oscoda" />,{" "}
            <Town name="Tawas City" /> and East Tawas, <Town name="Lewiston" />, <Town name="Harrisville" /> and <Town name="Hubbard Lake" />. If your town is not on the list, call and ask.
          </p>
        </div>
        <SmallTitle>Licensed, insured and local</SmallTitle>
        <Points points={LOCAL} />
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside items-center">
          <div className="stack">
            <Title>Get your gutters fixed</Title>
            <p>
              Call or text <Phone />
            </p>
            <p>
              Email <Anchor href={WRITE}>{business.email}</Anchor>
            </p>
            <p>
              <Anchor href={CONTACT}>Request a repair visit</Anchor>
            </p>
            <p>
              D&D Seamless Gutters, {street}, {town} {state} {zip}
            </p>
            <ButtonLink look="main" href={CONTACT}>
              Contact Us!
            </ButtonLink>
          </div>
          <RoofPhoto photo={PHOTOS.brickFront} shape={4 / 3} />
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>Frequently Asked Questions</Title>
          <Faq questions={QUESTIONS} />
        </div>
      </Section>
    </Page>
  );
}
