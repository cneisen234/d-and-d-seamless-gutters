import type { ReactNode } from "react";
import { CONTACT } from "@/lib/pages";
import { Anchor } from "./button";
import { Estimate } from "./estimate";
import { SmallTitle, Title } from "./title";

/** How Home and the town pages end: the way to a quote, and the towns. `beside`: what stands next to the towns. */
export function CallForQuote({ beside }: { beside?: ReactNode }) {
  return (
    <div data-call>
      <SmallTitle>Call For a Free Quote!</SmallTitle>
      <p>
        Protect your home or business from water damage and ensure long-lasting performance with our expert seamless gutter installation. Whether you need new gutters, repair or maintenance, our team
        is ready to help.
      </p>
      <p>
        Call or email D & D Seamless Gutters today to <Anchor href={CONTACT}>schedule a consultation</Anchor> and get a quote for your rain gutter project!
      </p>
      <div className={beside ? "beside mt-10 items-center gap-y-12" : undefined}>
        <div className="stack">
          <Title>Seamless Gutter Installation Specialists in Mio, Alpena, Hubbard Lake, Lewiston, Tawas, West Branch & Northern Michigan</Title>
          <Estimate>Talk with our team today</Estimate>
        </div>
        {beside}
      </div>
    </div>
  );
}
