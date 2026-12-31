import type { Service } from "@/data/services";
import { Anchor } from "./button";
import { Picture } from "./picture";
import { RoofPhoto } from "./roof-photo";
import { SmallTitle, Title } from "./title";

const Words = ({ name, words, href }: Service) => (
  <div>
    <SmallTitle>
      <Anchor href={href}>{name}</Anchor>
    </SmallTitle>
    <p>{words}</p>
  </div>
);

/** What they do: the first one large, the others beside it. A press anywhere on one opens its page. */
export function Services({ services }: { services: Service[] }) {
  const [lead, ...rest] = services;
  return (
    <>
      <div className="beside">
        <Title>Professional Seamless Gutter Installation Services</Title>
        <p>
          From gutter repair and cleaning to leaf guard installation, the D & D Seamless Gutters team offers a full range of gutter services to keep your water management system functioning smoothly.
          Our licensed and insured team promises your gutters are installed and maintained with precision and care.
        </p>
      </div>
      <div data-services>
        <div data-service>
          <RoofPhoto photo={lead.photo} shape={5 / 4} />
          <Words {...lead} />
        </div>
        <ul>
          {rest.map((s) => (
            <li key={s.name} data-service>
              <Picture {...s.photo} sizes="10rem" />
              <Words {...s} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
