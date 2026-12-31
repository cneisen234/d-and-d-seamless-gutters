import Image from "next/image";
import { hoursNow } from "@/data/hours";
import { TOWNS } from "@/data/towns";
import { business } from "@/lib/d-d-seamless-gutters";
import { thisYear } from "@/lib/dates";
import type { Column } from "@/lib/pages";
import { ROBOT_KEY } from "@/lib/robot-check";
import logo from "@/public/logo-white.webp";
import { Anchor } from "./button";
import { Hours } from "./hours";
import { Reach } from "./reach";
import { Run, RunEnd } from "./run";

export async function Footer({ columns }: { columns: Column[] }) {
  const hours = await hoursNow();
  return (
    <footer data-footer data-tone="field">
      <Run side="right" />
      <div data-footer-top>
        <Image src={logo} alt={business.name} sizes="16rem" />
        <p>Our seamless gutter systems are designed to be durable, leak-free and low-maintenance, ensuring long-lasting protection for your property.</p>
      </div>
      <div data-contact-info>
        <h2>Contact Info</h2>
        <Reach />
        {hours && <Hours hours={hours} />}
      </div>
      <div data-columns>
        {columns.map((column) => (
          <nav key={column.title} aria-label={`${column.title}, footer`}>
            <h2>{column.title}</h2>
            <ul>
              {column.links.map((l) => (
                <li key={l.href}>
                  <Anchor href={l.href}>{l.label}</Anchor>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="Service Areas">
          <h2>Service Areas</h2>
          <ul data-towns>
            {TOWNS.map(({ name, href }) => (
              <li key={name}>{href ? <Anchor href={href}>{name}, MI</Anchor> : `${name}, MI`}</li>
            ))}
          </ul>
        </nav>
      </div>
      <div data-small-print>
        <p>
          © {business.name} {thisYear()}. All Rights Reserved.
        </p>
        <p>License# {business.licenseNumber}</p>
        {ROBOT_KEY && (
          <p>
            Protected by reCAPTCHA. The Google <Anchor href="https://policies.google.com/privacy">Privacy Policy</Anchor> and{" "}
            <Anchor href="https://policies.google.com/terms">Terms of Service</Anchor> apply.
          </p>
        )}
        <p>
          <Anchor href="https://www.kindlingdigital.org/">Website by Kindling Digital</Anchor>
        </p>
      </div>
      <RunEnd />
    </footer>
  );
}
