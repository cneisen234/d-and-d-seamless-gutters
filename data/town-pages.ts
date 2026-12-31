// The nine town pages. Their words are in data/town-pages/, one file a town.

import { TOWNS } from "@/data/towns";
import { business } from "@/lib/d-d-seamless-gutters";
import type { Photo } from "@/lib/photo";
import type { TownPage, TownShown } from "@/lib/town-page";
import { PHOTOS } from "./photos";
import alpena from "./town-pages/alpena-mi.json";
import gaylord from "./town-pages/gaylord-mi.json";
import grayling from "./town-pages/grayling-mi.json";
import harrisville from "./town-pages/harrisville-mi.json";
import hubbardLake from "./town-pages/hubbard-lake-mi.json";
import lewiston from "./town-pages/lewiston-mi.json";
import oscoda from "./town-pages/oscoda-mi.json";
import tawas from "./town-pages/tawas-city-east-tawas.json";
import westBranch from "./town-pages/west-branch-mi.json";

const PAGES: Record<string, { page: unknown; photos: Photo[] }> = {
  Alpena: { page: alpena, photos: [PHOTOS.darkCorner, PHOTOS.brickFront, PHOTOS.meshRoofline] },
  Gaylord: { page: gaylord, photos: [PHOTOS.lift, PHOTOS.twoStory, PHOTOS.stoneFront] },
  Grayling: { page: grayling, photos: [PHOTOS.logHouse, PHOTOS.meshGuard, PHOTOS.logPorch] },
  Harrisville: { page: harrisville, photos: [PHOTOS.blueHome, PHOTOS.woodWall, PHOTOS.farmhouse] },
  "Hubbard Lake": { page: hubbardLake, photos: [PHOTOS.lakeside, PHOTOS.guardCorner, PHOTOS.rainChain] },
  Lewiston: { page: lewiston, photos: [PHOTOS.logLodge, PHOTOS.cedarRanch, PHOTOS.trailer] },
  Oscoda: { page: oscoda, photos: [PHOTOS.stoneFront, PHOTOS.logCabin, PHOTOS.grayTan] },
  "Tawas City": { page: tawas, photos: [PHOTOS.lakeside, PHOTOS.copper, PHOTOS.farmhouse] },
  "West Branch": { page: westBranch, photos: [PHOTOS.blueHomeFall, PHOTOS.logCabin, PHOTOS.cedarPorch] },
};

const FACTS: Record<string, string> = { license: business.licenseNumber, street: business.address.street, zip: business.address.zip };

/** The same page, with the business's facts in their places. */
const filled = (page: unknown) => JSON.parse(JSON.stringify(page).replace(/\{(\w+)\}/g, (_, fact: string) => FACTS[fact])) as TownPage;

const slugOf = (href: string) => href.slice(href.lastIndexOf("/") + 1);

/** The end of every town page's address. */
export const townSlugs = TOWNS.flatMap(({ href }) => (href ? [slugOf(href)] : []));

/** Where a town's page comes in, by the end of its address. */
export async function townPage(slug: string): Promise<TownShown | undefined> {
  const town = TOWNS.find(({ href }) => href && slugOf(href) === slug)?.name;
  if (!town) return undefined;
  const { page, photos } = PAGES[town];
  return { ...filled(page), town, photos };
}
