import type { Metadata } from "next";
import { Band } from "@/components/band";
import { ButtonLink } from "@/components/button";
import { CallForQuote } from "@/components/call-for-quote";
import { FinishPicker } from "@/components/finish-picker";
import { Gallery } from "@/components/gallery";
import { Page } from "@/components/page";
import { Reviews } from "@/components/reviews";
import { RoofPhoto } from "@/components/roof-photo";
import { SeasonHero } from "@/components/season-hero";
import { Section } from "@/components/section";
import { Services } from "@/components/services";
import { Title } from "@/components/title";
import { WhyUs } from "@/components/why-us";
import { hoursNow } from "@/data/hours";
import { photosNow, PHOTOS } from "@/data/photos";
import { reviewsNow } from "@/data/reviews";
import { SERVICES } from "@/data/services";
import { business } from "@/lib/d-d-seamless-gutters";
import { CONTACT } from "@/lib/pages";
import { seasonNow } from "@/lib/seasons";

export const metadata: Metadata = { title: `Seamless Gutters in Northern Michigan | ${business.titleName}`, description: business.description };

export default async function Home() {
  const [hours, photos, reviews] = await Promise.all([hoursNow(), photosNow("home"), reviewsNow("home")]);
  return (
    <Page>
      <SeasonHero first={seasonNow()} hours={hours} />

      <Section tone="wall" spout="right">
        <div className="beside">
          <Title>Seamless Gutters Built for Northern Michigan Weather</Title>
          <p>
            Owning the right gutter system can make all the difference when protecting your home from rain and harsh weather. D & D Seamless Gutters specializes in seamless gutter installation for homeowners and commercial properties across Northern Michigan, Alpena, Hubbard Lake, and Lewiston. Our
            seamless gutter systems are designed to be durable, leak-free and low-maintenance, ensuring long-lasting protection for your property.
          </p>
        </div>
        <div className="beside items-center">
          <RoofPhoto photo={PHOTOS.logCabin} shape={4 / 3} />
          <div className="stack">
            <Title>What are Seamless Gutters?</Title>
            <p>
              Seamless gutters are made from a single piece of material, resulting in fewer joints and less chance of leaks. This makes them a reliable and hassle-free choice, and our custom gutter installation guarantees a perfect fit to your structure for optimal water flow and protection. Every
              property is unique, and we deliver a personal touch on each job that caters to the specific style and build of the property.
            </p>
            <FinishPicker />
          </div>
        </div>
      </Section>

      <Section tone="page" spout="left">
        <Services services={SERVICES} />
        <Band>
          <p>Now Offering</p>
          <p>
            Siding <span>Soffit & Fascia</span>
          </p>
          <ButtonLink look="main" href={CONTACT}>
            Get a free estimate.
          </ButtonLink>
        </Band>
      </Section>

      <Section tone="field" spout="right">
        <WhyUs photo={PHOTOS.van} />
      </Section>

      <Section tone="wall" spout="left">
        <Title>Our Work</Title>
        <Gallery photos={photos} label="Our Work" />
      </Section>

      <Section tone="page" spout="right">
        <Reviews reviews={reviews} />
      </Section>

      <Section tone="wall" spout="left">
        <div className="beside items-center">
          <div className="stack">
            <Title>Seamless Gutter Solutions in Northern Michigan</Title>
            <p>
              We understand every property is different, which is why we offer custom seamless gutters for all types of homes and commercial buildings, including pole barns and barndominiums. Whether you’re a new home or business owner, or you’re looking to upgrade your current system, we can provide the
              ideal gutter solution tailored to your needs.
            </p>
          </div>
          <RoofPhoto photo={PHOTOS.stoneFront} shape={4 / 3} />
        </div>
        <CallForQuote />
      </Section>
    </Page>
  );
}
