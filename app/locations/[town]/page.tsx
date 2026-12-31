import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anchor } from "@/components/button";
import { CallForQuote } from "@/components/call-for-quote";
import { ContactForm } from "@/components/contact-form";
import { Faq } from "@/components/faq";
import { Gallery } from "@/components/gallery";
import { Page } from "@/components/page";
import { Phrases } from "@/components/phrases";
import { Reviews } from "@/components/reviews";
import { Section } from "@/components/section";
import { Services } from "@/components/services";
import { PageTitle, SmallTitle, Title } from "@/components/title";
import { TownMap } from "@/components/town-map";
import { TownPart } from "@/components/town-part";
import { WhyUs } from "@/components/why-us";
import { PHOTOS, photosNow } from "@/data/photos";
import { reviewsNow } from "@/data/reviews";
import { SERVICES } from "@/data/services";
import { townPage, townSlugs } from "@/data/town-pages";
import { business } from "@/lib/d-d-seamless-gutters";
import { SNOW_BARS } from "@/lib/pages";
import type { TownShown } from "@/lib/town-page";

type Asked = { params: Promise<{ town: string }> };

export const generateStaticParams = () => townSlugs.map((town) => ({ town }));

const asked = async ({ params }: Asked) => (await townPage((await params).town)) ?? notFound();

export async function generateMetadata(props: Asked): Promise<Metadata> {
  const { metaTitle, description } = await asked(props);
  return { title: { absolute: metaTitle }, description };
}

type Shown = { tone: "wall" | "page" | "field"; is: ReactNode };

/** What this town's page says on its own. Every other part has a photo, as long as there are photos. */
function ownParts({ parts, warranty, photos }: TownShown): Shown[] {
  const all = [...parts, { title: "Our Warranty and What to Expect", blocks: warranty }];
  return all.map((part, i) => ({ tone: i % 2 ? "page" : "wall", is: <TownPart part={part} photo={i % 2 ? undefined : photos[i / 2]} /> }));
}

export default async function TownLocation(props: Asked) {
  const town = await asked(props);
  const [photos, reviews] = await Promise.all([photosNow("towns"), reviewsNow("towns")]);

  const own = ownParts(town);
  // The run starts on the right on every town's page, so the form stands in one place whichever is picked. With an odd
  // number of sections, two of them share one.
  const isEven = (own.length + (town.services ? 1 : 0)) % 2 === 0;
  const services = <Services services={SERVICES.filter((s) => s.href !== SNOW_BARS)} />;
  const work = (
    <>
      <Title>Some of Our Work</Title>
      <Gallery photos={photos} label="Some of Our Work" />
    </>
  );

  const sections: Shown[] = [
    {
      tone: "page",
      is: (
        <div className="beside">
          <div className="stack">
            <PageTitle>{town.title}</PageTitle>
            {town.lead.map((words, i) => (
              <p key={i}>
                <Phrases of={words} />
              </p>
            ))}
            <p data-hand>{town.byline}</p>
            {town.about.map((words) => (
              <p key={words}>{words}</p>
            ))}
            <p>{business.license}</p>
          </div>
          <ContactForm title="Get Free Gutter Estimate!" town={town.town} />
        </div>
      ),
    },
    ...(town.services
      ? [
          {
            tone: "field" as const,
            is: (
              <>
                <Title>{town.services.title}</Title>
                <ul data-offers>
                  {town.services.items.map(({ name, words, href }) => (
                    <li key={name}>
                      <SmallTitle>{name}</SmallTitle>
                      <p>{words}</p>
                      <Anchor data-look="line" href={href}>
                        Learn More<span className="sr-only">: {name}</span>
                      </Anchor>
                    </li>
                  ))}
                </ul>
              </>
            ),
          },
        ]
      : []),
    ...own,
    { tone: "field", is: <WhyUs photo={PHOTOS.van} more={town.more} /> },
    ...(isEven
      ? [
          { tone: "wall" as const, is: services },
          { tone: "page" as const, is: work },
        ]
      : [
          {
            tone: "wall" as const,
            is: (
              <>
                {services}
                {work}
              </>
            ),
          },
        ]),
    { tone: "wall", is: <Reviews reviews={reviews} linked /> },
    { tone: "page", is: <CallForQuote beside={<TownMap here={town.town} />} /> },
    {
      tone: "wall",
      is: (
        <div className="beside">
          <Title>{town.questions.title}</Title>
          <Faq questions={town.questions.items.map(({ asks, answer }) => ({ asks, answer: answer.map((words, i) => <Phrases key={i} of={words} />) }))} />
        </div>
      ),
    },
  ];

  return (
    <Page>
      {sections.map(({ tone, is }, i) => (
        <Section key={i} tone={tone} spout={i % 2 ? "left" : "right"}>
          {is}
        </Section>
      ))}
    </Page>
  );
}
