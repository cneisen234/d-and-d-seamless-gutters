import type { Metadata } from "next";
import type { ComponentProps } from "react";
import { Anchor } from "@/components/button";
import { Estimate } from "@/components/estimate";
import { Faq, type Question } from "@/components/faq";
import { Page } from "@/components/page";
import { PageTop } from "@/components/page-top";
import { PostLink } from "@/components/post-link";
import { Reviews } from "@/components/reviews";
import { RoofKinds } from "@/components/roof-kinds";
import { RoofPhoto } from "@/components/roof-photo";
import { Rows } from "@/components/rows";
import { Section } from "@/components/section";
import { Services } from "@/components/services";
import { SnowBarCost } from "@/components/snow-bar-cost";
import { SnowLoad } from "@/components/snow-load";
import { Title } from "@/components/title";
import { Town } from "@/components/town";
import { WhyUs } from "@/components/why-us";
import { PHOTOS } from "@/data/photos";
import { reviewsNow } from "@/data/reviews";
import { SERVICES } from "@/data/services";
import { business } from "@/lib/d-d-seamless-gutters";
import { CALL } from "@/lib/links";
import { CONTACT, INSTALLATION, LEAF_GUARDS, REPAIR, SNOW_BARS, WARRANTY } from "@/lib/pages";

export const metadata: Metadata = {
  title: { absolute: "Snow Bars for Metal Roofs in Northern Michigan | D&D Gutters" },
  description: "Snow bars stop a metal roof dumping its whole snow load onto your gutters and doorway. D&D Seamless Gutters fits them across Northern Michigan from Mio.",
};

const NEEDED_WITH = [
  "A gutter below the slope that you want to keep",
  "A door, a porch, a walkway or a deck under the eave",
  "Somewhere people park, or where propane tanks and meters sit",
  "A steep pitch, which releases sooner and faster",
  "A long slope, which means more mass gathering before it lets go",
  "A lower roof below an upper roof, so the upper one unloads onto it",
];

const ROOFS: ComponentProps<typeof RoofKinds>["roofs"] = [
  { kind: "seam", name: "Standing seam metal", snow: "Releases cleanly and early, slides furthest", check: "Needs a different retention system. We refer these out." },
  { kind: "fastened", name: "Exposed fastener steel", snow: "Slides, but the ribs slow it slightly", check: "This is the roof we fit snow bars to, new or existing" },
  { kind: "over", name: "Metal over an old shingle layer", snow: "Behaves like metal, but the substrate is a question", check: "What is underneath and whether it will hold a fixing" },
  { kind: "shingle", name: "Asphalt shingle", snow: "Grips much better, rarely sheds in one sheet", check: "Usually not needed. Our snow bars are a metal roof add-on" },
];

const SIGNS = [
  "A gutter run that is bent, sagging or pulled away on one slope only",
  "Hanger screw holes torn open in the fascia board",
  "A pile of snow and ice that always lands in the same place",
  "Shingles, moss or debris on the ground below one eave in spring",
  "A dented downspout or a crushed gutter corner at the bottom of a slope",
];

const AREAS = ["Mio", "Alpena", "Hubbard Lake", "West Branch", "Lewiston", "Oscoda", "Tawas City"];

const QUESTIONS: Question[] = [
  {
    asks: "What are snow bars?",
    answer:
      "Rows of metal bars mounted across a metal roof to hold snow in place. Instead of the whole load releasing at once and sliding off, the snow is held in sections and melts off gradually into the gutter.",
  },
  {
    asks: "Do snow bars damage a metal roof?",
    answer:
      "Fitted properly they should not. We buy our snow bars from the same company that supplies the metal roof materials, and fasten them with the same fasteners used on the roof panels, so everything is designed to work together when it is installed correctly. We fit exposed fastener metal roofs and put up tens of thousands of feet of bars a year. Standing seam needs a different retention system, so we refer those out.",
  },
  {
    asks: "Will snow bars stop ice dams?",
    answer:
      "No. Ice dams come from heat escaping into the roof deck and melting snow that refreezes at the cold eave. Snow bars control where snow goes, not how warm the roof is. They are different problems with different fixes.",
  },
  { asks: "Can snow bars be added to a roof that is already up?", answer: "Yes. We add snow bars to existing exposed fastener metal roofs all the time, including roofs we did not put on." },
  {
    asks: "Do I need snow bars on an asphalt shingle roof?",
    answer: "Shingles grip snow far better than metal and rarely shed in one sheet, so it is usually not the same problem. Our snow bars are for metal roofs.",
  },
  {
    asks: "How much do snow bars cost?",
    answer:
      "Typically about $6 a foot. The total depends on the length of roof edge covered and the number of rows the slope needs. Most buildings need one row, and we measure and give you a written price for free.",
  },
];

export default async function SnowBarsPage() {
  const reviews = await reviewsNow("snowBars");
  return (
    <Page>
      <Section tone="page" spout="right">
        <PageTop title="Snow Bars for Metal Roofs in Northern Michigan" asks="Get Free Gutter Estimate!" photo={PHOTOS.snowBarsRoof} />
        <div className="beside">
          <div className="stack">
            <p data-hand>Written and reviewed by Antonio DeFlorio, Owner.</p>
            <p>In business since 2017, and Antonio has been installing gutters for over 10 years.</p>
          </div>
          <div className="stack">
            <p>
              Snow bars are metal bars mounted along a metal roof to hold snow in place so it melts off gradually instead of sliding off in one sheet. In Northern Michigan that matters because a
              sliding snow load tears gutters off the fascia, buries doorways and walkways, and damages anything parked below. D&D Seamless Gutters, a licensed and insured installer (MI License #
              {business.licenseNumber}) based at {business.address.street} in Mio, Michigan, fits snow bars on exposed fastener metal roofs across Northern Michigan, including Alpena, Grayling, West
              Branch, Oscoda, Lewiston and Gaylord. Call <Anchor href={CALL}>{business.phone}</Anchor> to get on the schedule.
            </p>
            <p>
              On a metal roof in Northern Michigan, snow bars are not a cosmetic decision. A whole winter’s accumulation coming off at once has enough weight and enough speed to take a gutter off the
              fascia, bury a doorway, and flatten whatever is parked below it. We fit them on exposed fastener metal, the ribbed barn style panel on most pole barns, garages and plenty of houses up
              here, and we put up tens of thousands of feet of them a year. Same straight advice we would give a neighbor.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="field" spout="left" iced>
        <div className="beside">
          <Title>What do snow bars actually do?</Title>
          <div className="stack">
            <p>
              They break up the sheet. Snow on a metal roof is sitting on a slick surface, and once the layer against the panel warms up enough to release, the whole mass slides as one piece. Rows of
              bars hold that mass in sections so it has to melt and drain through the gutter rather than let go all at once.
            </p>
            <p>That is the difference between water leaving your roof the way it is supposed to, and several hundred pounds of wet snow arriving somewhere you did not plan for.</p>
          </div>
        </div>
        <SnowLoad />
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside">
          <div className="stack">
            <Title>Do I need snow bars on my metal roof?</Title>
            <RoofPhoto photo={PHOTOS.snowBars} shape={4 / 3} />
          </div>
          <div className="stack">
            <p>Not every metal roof does. The ones that do usually have at least one of these.</p>
            <Rows rows={NEEDED_WITH} />
            <p>If the slope faces an open field and nothing below it matters, snow bars are optional. If anything below it matters, they are cheaper than the thing they prevent.</p>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>What happens to gutters on a metal roof without snow bars?</Title>
          <div className="stack">
            <p>
              They get pulled off, usually at the hangers, and usually taking a strip of fascia with them. We wrote up{" "}
              <PostLink to="what-happens-to-gutters-on-a-metal-roof-without-snow-bars">what happens to gutters on a metal roof without snow bars</PostLink>, because it is the single most common metal
              roof call we get in the spring, and it is always avoidable.
            </p>
            <p>
              <strong>Why the gutter is the part that loses.</strong> A gutter is engineered to carry water and hold its own weight. It is screwed to a fascia board with hidden hangers spaced for that
              load. A sliding snow pack does not apply weight gently from above, it applies force sideways and downwards at the eave edge. Nothing about a gutter is designed to stop that, and nothing
              should be. If yours already took a hit, <Anchor href={REPAIR}>gutter repair</Anchor> or a new <Anchor href={INSTALLATION}>seamless gutter installation</Anchor> comes after the bars.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside">
          <Title>Which roofs can snow bars be fitted to?</Title>
          <p>
            It depends on the panel. We fit snow bars on exposed fastener metal, the ribbed barn style panel, on any roof that is not textured. Standing seam takes a different snow retention system,
            so we refer those out rather than fit something that is not right for it. Bars can go on a roof that is already up, including one we did not install. Most buildings need one row. Bigger or
            steeper roofs need more.
          </p>
        </div>
        <RoofKinds roofs={ROOFS} />
        <p>
          We are gutter people, not roofers. If the panel or the substrate is in bad enough shape that a fixing is a problem, we will tell you instead of mounting to it. We do not do roofing or ice
          removal, and we typically do not install heat cables, which mostly cover up an insulation problem. If the roof needs work, we can point you to a roofer.
        </p>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside items-center">
          <div className="stack">
            <Title>What do snow bars cost in Northern Michigan?</Title>
            <p>
              Snow bars typically run about $6 a foot. The total depends on the length of roof edge they cover and the number of rows the slope needs. A long steep slope over a doorway needs more than
              a short slope over nothing. We measure and give you a written price for free.
            </p>
            <p>The useful comparison is not against zero. It is against a torn off gutter, a replaced fascia board, and whatever was under the eave at the time.</p>
          </div>
          <SnowBarCost />
        </div>
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside">
          <div className="stack">
            <Title>When is the best time to put snow bars up?</Title>
            <p>
              Most people call in late fall, after thinking about it all of last winter, and that is when snow bar calls flood in every year. We do not install snow bars on a metal roof that has snow
              on it, and we do not get on a metal roof that is wet from rain or dew. Bars are ordered in a color that matches your roof, which takes about 2 to 3 weeks. So call as early as you can,
              and we can get your bars on order and installed safely before the weather turns.
            </p>
          </div>
          <div className="stack">
            <p data-lead>Signs last winter already told you:</p>
            <Rows rows={SIGNS} />
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <div className="stack">
            <Title>Do snow bars stop ice dams?</Title>
            <p>
              No, and anyone who says otherwise is selling something. Ice dams are caused by heat escaping the living space, warming the underside of the roof deck, melting snow that then refreezes at
              the cold eave. Snow bars control where the snow goes. They do not change the temperature of your roof deck. Our article on{" "}
              <PostLink to="ice-dams-and-gutters-in-northern-michigan">ice dams and gutters in Northern Michigan</PostLink> explains the difference.
            </p>
          </div>
          <div className="stack">
            <Title>What else should go on the roof at the same time?</Title>
            <p>
              If the gutter is coming off the slope anyway, or if it was damaged last winter, doing the gutter and the snow bars in the same visit saves a second setup. The same goes for{" "}
              <Anchor href={LEAF_GUARDS}>leaf guards</Anchor>. It is one trip and one lot of ladder work instead of three. If you have a cabin to close up, see{" "}
              <PostLink to="how-we-winterize-a-cabins-gutters-before-the-snow">how we winterize a cabin’s gutters before the snow</PostLink>, and if you are wondering whether new gutters can still go
              up, read <PostLink to="can-you-install-seamless-gutters-in-winter-in-northern-michigan">whether gutters can be installed in winter</PostLink>.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="wall" spout="right">
        <Title>Some of Our Snow Bar Jobs</Title>
        <div className="beside">
          <RoofPhoto photo={PHOTOS.snowBarsRoof} shape={4 / 3} />
          <RoofPhoto photo={PHOTOS.snowBars} shape={4 / 3} />
        </div>
        <div className="beside">
          <div className="stack">
            <Title>Our Warranty and What to Expect</Title>
            <p>
              When you hire D&D Seamless Gutters for snow bar installation, we measure your home and give you a clear, written price before any work starts. No surprises and no pressure. Our snow bars
              are backed by a 25-year limited warranty. The 25-year warranty covers workmanship as well when our suggestions are followed as specified on{" "}
              <Anchor href={WARRANTY}>our warranty page</Anchor>.
            </p>
          </div>
          <div className="stack">
            <Title>Areas We Serve In Northern Michigan</Title>
            <ul data-areas>
              {AREAS.map((name) => (
                <li key={name}>
                  <Town name={name} />, MI
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="field" spout="left">
        <WhyUs photo={PHOTOS.cedarPorch} />
      </Section>

      <Section tone="wall" spout="right">
        <Services services={SERVICES.filter((s) => s.href !== SNOW_BARS)} />
      </Section>

      <Section tone="page" spout="left">
        <Reviews reviews={reviews} linked />
      </Section>

      <Section tone="wall" spout="right">
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.winterCabin} shape={4 / 3} />
          <div className="stack">
            <Title>Stop the snow before it takes your gutters with it.</Title>
            <p>
              A full winter’s snowpack coming off a metal roof at once takes the gutters with it, and anything else in its path. Snow bars hold it in place so it melts off gradually instead of letting
              go in one sheet.
            </p>
            <p>
              Call or email D & D Seamless Gutters today to <Anchor href={CONTACT}>schedule a consultation</Anchor> and get a quote for snow bars on your roof.
            </p>
            <Estimate>Get Free Gutter Estimate!</Estimate>
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <div className="beside">
          <Title>FAQs for Snow Bars in Northern Michigan</Title>
          <Faq questions={QUESTIONS} />
        </div>
      </Section>
    </Page>
  );
}
