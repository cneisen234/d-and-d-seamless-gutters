"use client";

import Image from "next/image";
import { SEASONS } from "@/data/seasons";
import { business } from "@/lib/d-d-seamless-gutters";
import type { WeekHours } from "@/lib/hours";
import { seasonNow, type SeasonId } from "@/lib/seasons";
import { ButtonLink } from "./button";
import { Estimate } from "./estimate";
import { SeasonEdge } from "./season-edge";
import { PageTitle } from "./title";
import { useBrowser } from "./use-browser";
import { YardSign } from "./yard-sign";

/** The top of Home, dressed for the season it is now in Mio. `first`: the season when the page was made. */
export function SeasonHero({ first, hours }: { first: SeasonId; hours: WeekHours | null }) {
  const today = useBrowser(seasonNow, first);
  const now = SEASONS.find((s) => s.id === today) ?? SEASONS[0];

  return (
    <section data-hero data-season={now.id}>
      <div data-hero-words>
        <p data-hand>{business.slogan}</p>
        <PageTitle>
          <em>Seamless</em> Gutter Installation in Mio & Northern Michigan
        </PageTitle>
        <div data-season-says>
          <p>{now.says}</p>
          <ButtonLink look="line" href={now.link.href}>
            {now.link.label}
          </ButtonLink>
        </div>
        <Estimate>Get Free Gutter Estimate!</Estimate>
        <p>{business.license}</p>
      </div>
      <div data-hero-photo>
        <Image src={now.photo} alt={now.alt} fill sizes="(min-width: 58rem) 55vw, 100vw" loading="eager" fetchPriority="high" />
        {hours && <YardSign hours={hours} />}
      </div>
      <SeasonEdge season={now.id} />
    </section>
  );
}
