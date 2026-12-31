import antonio from "@/public/photos/antonio.webp";
import blueHomeFall from "@/public/photos/blue-home-fall.webp";
import blueHome from "@/public/photos/blue-home.webp";
import brickFront from "@/public/photos/brick-front.webp";
import cedarPorch from "@/public/photos/cedar-porch.webp";
import cedarRanch from "@/public/photos/cedar-ranch.webp";
import copper from "@/public/photos/copper.webp";
import darkCorner from "@/public/photos/dark-corner.webp";
import farmhouse from "@/public/photos/farmhouse.webp";
import grayTan from "@/public/photos/gray-tan.webp";
import guardCorner from "@/public/photos/guard-corner.webp";
import gutterRx from "@/public/photos/gutter-rx.webp";
import lakeside from "@/public/photos/lakeside.webp";
import lift from "@/public/photos/lift.webp";
import logCabin from "@/public/photos/log-cabin.webp";
import logHouse from "@/public/photos/log-house.webp";
import logLodge from "@/public/photos/log-lodge.webp";
import logPorch from "@/public/photos/log-porch.webp";
import meshGuard from "@/public/photos/mesh-guard.webp";
import meshRoofline from "@/public/photos/mesh-roofline.webp";
import microMesh from "@/public/photos/micro-mesh.webp";
import perforatedGuard from "@/public/photos/perforated-guard.webp";
import rainChain from "@/public/photos/rain-chain.webp";
import snowBars from "@/public/photos/snow-bars.webp";
import snowBarsRoof from "@/public/photos/snow-bars-roof.webp";
import stoneFront from "@/public/photos/stone-front.webp";
import tRex from "@/public/photos/t-rex.webp";
import trailer from "@/public/photos/trailer.webp";
import twoStory from "@/public/photos/two-story.webp";
import van from "@/public/photos/van.webp";
import sheetGutterRx from "@/public/photos/warranty-gutter-rx.webp";
import sheetHydroFlow from "@/public/photos/warranty-hydroflow.webp";
import sheetTRex from "@/public/photos/warranty-t-rex.webp";
import winterCabin from "@/public/photos/winter-cabin.webp";
import woodWall from "@/public/photos/wood-wall.webp";
import type { Photo } from "@/lib/photo";

/** Every photo of their work, once. The descriptions come from the ones on their own site. */
export const PHOTOS = {
  antonio: { ...antonio, alt: "Owner of D&D Seamless Gutters, Antonio DeFlorio" },
  blueHome: { ...blueHome, name: "Blue Home", alt: "Tan seamless gutter over the bay window of a blue home" },
  blueHomeFall: { ...blueHomeFall, name: "Blue Home", alt: "White seamless gutters installed on Blue Home in West Branch MI" },
  brickFront: { ...brickFront, name: "Stone Front Home", alt: "Seamless gutters on a gray home with a stone front and a wood entry" },
  cedarPorch: { ...cedarPorch, alt: "Seamless aluminum gutter installed on a home in West Branch, Michigan" },
  cedarRanch: { ...cedarRanch, name: "Ranch Home", alt: "Seamless gutters on a cedar sided ranch home with a stone foundation" },
  copper: { ...copper, name: "Cedar Sided Home", alt: "Copper colored seamless gutters and downspout on a cedar sided home" },
  darkCorner: { ...darkCorner, alt: "Tan seamless gutters and downspout on a dark gray vinyl sided home" },
  farmhouse: { ...farmhouse, name: "Farmhouse", alt: "White seamless gutters on a two story farmhouse with a covered porch" },
  grayTan: { ...grayTan, name: "Dark Gray Home", alt: "Tan seamless gutters and downspout on a dark gray two story home" },
  guardCorner: { ...guardCorner, alt: "Finished white gutter corner under a tree in Hubbard Lake, Michigan" },
  gutterRx: { ...gutterRx, alt: "GutterRX perforated leaf guard along a shingle roof" },
  lakeside: { ...lakeside, alt: "Seamless gutters over a covered deck with a wood ceiling" },
  lift: { ...lift, alt: "D&D crew using a lift to install gutters on a two story home" },
  logCabin: { ...logCabin, name: "Log Cabin", alt: "Seamless gutter and downspout on a log cabin near West Branch in Ogemaw County, Michigan" },
  logHouse: { ...logHouse, alt: "Roof gutter system on log house in forest" },
  logLodge: { ...logLodge, alt: "Seamless gutters on a long log home with a stone foundation" },
  logPorch: { ...logPorch, alt: "Seamless gutters over the porch of a log home" },
  meshGuard: { ...meshGuard, alt: "Leaf guard on a gutter along a shingle roof" },
  meshRoofline: { ...meshRoofline, alt: "Mesh leaf guard on a seamless gutter along an asphalt shingle roof" },
  microMesh: { ...microMesh, alt: "Micro mesh leaf guard along a shingle roof" },
  perforatedGuard: { ...perforatedGuard, alt: "Perforated gutter guard over a seamless gutter on a shingle roof" },
  rainChain: { ...rainChain, alt: "Copper rain chain hanging from the corner of a covered porch" },
  sheetGutterRx: { ...sheetGutterRx, alt: "The first page of the GutterRX warranty" },
  sheetHydroFlow: { ...sheetHydroFlow, alt: "The first page of the Hydro Flo warranty" },
  sheetTRex: { ...sheetTRex, alt: "The first page of the Alu-Rex T-Rex warranty" },
  snowBars: { ...snowBars, alt: "Snow bar fitted on an exposed fastener metal roof in Michigan" },
  snowBarsRoof: { ...snowBarsRoof, alt: "Two rows of snow bars on a green metal roof in Northern Michigan" },
  stoneFront: { ...stoneFront, alt: "Seamless gutters on a gray sided home with brick accents and landscaping" },
  tRex: { ...tRex, alt: "Alu-Rex T-Rex leaf guard under a metal roof" },
  trailer: { ...trailer, alt: "D&D Seamless Gutters trailer parked at a finished stone front home" },
  twoStory: { ...twoStory, name: "Two Story Home", alt: "Black gutters installed on two story home in Mio, MI" },
  van: { ...van, name: "White Home", alt: "D&D work van and lift at a new white home build" },
  winterCabin: { ...winterCabin, alt: "Northern Michigan cabin with snow built up on a metal roof and no snow retention fitted" },
  woodWall: { ...woodWall, alt: "Black seamless gutter and downspout on a two story home with wood siding" },
} satisfies Record<string, Photo>;

const GALLERIES = {
  home: [PHOTOS.farmhouse, PHOTOS.logCabin, PHOTOS.grayTan, PHOTOS.copper, PHOTOS.twoStory, PHOTOS.blueHomeFall, PHOTOS.cedarRanch],
  installation: [PHOTOS.brickFront, PHOTOS.copper, PHOTOS.blueHome, PHOTOS.grayTan, PHOTOS.cedarRanch, PHOTOS.van],
  towns: [PHOTOS.twoStory, PHOTOS.gutterRx, PHOTOS.blueHomeFall, PHOTOS.microMesh],
};

/** Where a gallery's photos come in. */
export const photosNow = async (page: keyof typeof GALLERIES): Promise<Photo[]> => GALLERIES[page];
