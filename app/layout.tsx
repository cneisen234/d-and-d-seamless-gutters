import type { Metadata, Viewport } from "next";
import { Adamina, Barlow_Semi_Condensed, Nunito_Sans, Shadows_Into_Light_Two } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SiteWide } from "@/components/site-wide";
import { business } from "@/lib/d-d-seamless-gutters";
import { menus } from "@/lib/menus";
import "./globals.css";

const display = Adamina({ weight: "400", subsets: ["latin"], variable: "--font-adamina" });
const heading = Barlow_Semi_Condensed({ weight: ["600"], subsets: ["latin"], variable: "--font-barlow" });
const hand = Shadows_Into_Light_Two({ weight: "400", subsets: ["latin"], variable: "--font-shadows" });
const body = Nunito_Sans({ subsets: ["latin"], variable: "--font-nunito-sans" });

/** Made again once a day, so the footer's year is right on January 1. Next reads only a plain number here. */
export const revalidate = 86400;

/** The header's own color. */
export const viewport: Viewport = { themeColor: "#F8FAFA" };

export const metadata: Metadata = {
  // A demo repeats their site word for word, so Google is kept out until it takes that site's place. `isDemo` alone
  // decides it: there's nothing else to undo at launch.
  robots: business.isDemo ? { index: false, follow: false } : undefined,
  metadataBase: new URL(business.url),
  title: { default: business.titleName, template: `%s | ${business.titleName}` },
  description: business.description,
  applicationName: business.name,
  appleWebApp: { title: business.name },
  openGraph: { siteName: business.name, type: "website", locale: "en_US" },
  formatDetection: { telephone: false, email: false, address: false, date: false, url: false },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { menu, button, columns } = await menus();
  return (
    <html lang="en" className={`${display.variable} ${heading.variable} ${hand.variable} ${body.variable}`}>
      <body>
        <Header menu={menu} button={button} />
        {children}
        <Footer columns={columns} />
        <SiteWide />
      </body>
    </html>
  );
}
