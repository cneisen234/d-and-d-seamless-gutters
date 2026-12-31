import { PHOTOS } from "@/data/photos";
import { CONTACT, INSTALLATION, LEAF_GUARDS, REPAIR, SNOW_BARS } from "@/lib/pages";
import type { Post } from "@/lib/post";

// DEMO: five posts that show how the blog works. The titles are the ones on their own blog. What they say comes from
// their service and town pages. The days are ours.
const POSTS: Post[] = [
  {
    slug: "can-you-install-seamless-gutters-in-winter-in-northern-michigan",
    title: "Can You Install Seamless Gutters in Winter in Northern Michigan?",
    summary: "Sometimes, and it depends on the week. Aluminum can be rolled and hung in cold weather. Here is what stops a job.",
    photo: PHOTOS.lift,
    day: "2026-12-16",
    html: `
      <p>Sometimes, and it depends on the week. We look at the house and tell you honestly whether to do it now or book it for spring.</p>
      <h2>What stops a winter job</h2>
      <p>Aluminum can be rolled and hung in cold weather. These are the things that get in the way:</p>
      <ul>
        <li>Ice on the roof edge</li>
        <li>Deep snow that has to be cleared off the work area first</li>
        <li>Sealant that will not cure in the cold</li>
      </ul>
      <h2>If your gutter is already failing</h2>
      <p>Say so on the call. Water running behind a gutter all winter does more damage than the gutter costs to replace, because it goes into the fascia and then into the soffit.</p>
      <p>A repair in winter is a different question from a full replacement. We take <a href="${REPAIR}">gutter repair</a> calls through December, January and February. Some can be done right away. Others are better stabilized now and finished once the roof edge is clear of ice.</p>
      <h2>How soon we can get there</h2>
      <p>In December and January we are usually booking 1 to 3 weeks out. <a href="${CONTACT}">Tell us about your house</a> and we will tell you what makes sense.</p>`,
  },
  {
    slug: "ice-dams-and-gutters-in-northern-michigan",
    title: "Ice Dams and Gutters in Northern Michigan",
    summary: "Ice dams start with heat escaping into the roof deck. Here is what the ice does to a gutter, and what helps.",
    photo: PHOTOS.logCabin,
    day: "2026-12-02",
    html: `
      <p>Snow and ice are harder on a gutter than rain ever is. Winter does more damage to a gutter here than rain does all summer.</p>
      <h2>Where an ice dam comes from</h2>
      <p>Heat escapes the living space and warms the underside of the roof deck. The snow above it melts, runs down, and refreezes at the cold eave.</p>
      <h2>What the ice does to a gutter</h2>
      <ul>
        <li><strong>Weight.</strong> A full gutter of ice is heavy enough to bend the hangers or pull the spikes out of the fascia.</li>
        <li><strong>Freeze and thaw.</strong> Water backs up behind an ice ridge at the eave, finds a joint or a nail hole, and gets into the fascia and soffit.</li>
        <li><strong>Clogs frozen solid.</strong> A gutter that went into winter full of pine needles cannot drain at all once it freezes, so every thaw overflows.</li>
      </ul>
      <h2>Will snow bars stop it?</h2>
      <p>No. <a href="${SNOW_BARS}">Snow bars</a> control where the snow goes. They do not change the temperature of your roof deck. They are different problems with different fixes.</p>
      <h2>What we can do</h2>
      <p>A clear, properly pitched gutter matters. <a href="${LEAF_GUARDS}">Leaf guards</a> keep pine needles and leaves out, so the gutter keeps draining. We do not do roofing, ice dam removal or heat cable installation. Our work is the gutters, downspouts, leaf guards and snow bars.</p>`,
  },
  {
    slug: "what-happens-to-gutters-on-a-metal-roof-without-snow-bars",
    title: "What Happens to Gutters on a Metal Roof Without Snow Bars",
    summary: "They get pulled off, usually at the hangers, and usually taking a strip of fascia with them.",
    photo: PHOTOS.winterCabin,
    day: "2026-11-11",
    html: `
      <p>They get pulled off, usually at the hangers, and usually taking a strip of fascia with them. It is the single most common metal roof call we get in the spring, and it is always avoidable.</p>
      <h2>Why the snow lets go all at once</h2>
      <p>Snow on a metal roof is sitting on a slick surface. Once the layer against the panel warms up enough to release, the whole mass slides as one piece.</p>
      <h2>Why the gutter loses</h2>
      <p>A gutter is engineered to carry water and hold its own weight. A sliding snow pack applies force sideways and downwards at the eave edge, and nothing about a gutter is designed to stop that.</p>
      <h2>What snow bars change</h2>
      <p>Rows of bars hold the snow in sections, so it has to melt and drain through the gutter rather than let go all at once. <a href="${SNOW_BARS}">Snow bars</a> typically run about $6 a foot, and most buildings need one row.</p>
      <p>We do not install them on a metal roof that has snow on it, and the bars take about 2 to 3 weeks to order in a color that matches your roof. So call as early as you can.</p>`,
  },
  {
    slug: "how-we-winterize-a-cabins-gutters-before-the-snow",
    title: "How We Winterize a Cabin’s Gutters Before the Snow",
    summary: "If your place sits empty for months at a time, your gutters have to work without anyone checking on them.",
    photo: PHOTOS.logHouse,
    day: "2026-10-14",
    html: `
      <p>If your place sits empty for months at a time, your gutters have to work without anyone checking on them. A clogged gutter on an empty cottage can overflow all winter and nobody sees it until spring.</p>
      <h2>Clear the gutters first</h2>
      <p>We clear the leaves, pine needles and shingle grit that pack up over the season, so water reaches the downspout before winter sets in. A fall cleaning before you close up the cabin is the cheapest thing you can do to protect it over the winter.</p>
      <h2>What we look at on a cabin</h2>
      <ul>
        <li><strong>Gutter size.</strong> Undersized gutters overflow in a heavy rain even when they are clean.</li>
        <li><strong>Downspout placement.</strong> Water has to leave the house and keep going, especially on cabins built on slopes down to the lake.</li>
        <li><strong>Tree cover.</strong> If the roof is under pines or oaks, we will talk to you about <a href="${LEAF_GUARDS}">leaf guards</a>.</li>
        <li><strong>Roof type.</strong> Metal roofs get <a href="${SNOW_BARS}">snow bars</a>, so a snow slide does not rip the gutters off while you are gone.</li>
      </ul>
      <h2>You don’t have to be there</h2>
      <p>Nobody needs to be home, and we do not need to get inside. We just need access around the outside of the house. In the fall we are usually booking about 2 to 3 weeks out, so <a href="${CONTACT}">get in touch</a> before you close up.</p>`,
  },
  {
    slug: "how-much-do-seamless-gutters-cost-in-michigan",
    title: "How Much Do Seamless Gutters Cost in Michigan?",
    summary: "Pricing is typically $8–$12 per linear foot, and our average job is around $1,500. Here is what moves the number.",
    photo: PHOTOS.trailer,
    day: "2026-09-09",
    html: `
      <p>Pricing is typically $8–$12 per linear foot, and our average job is around $1,500. Where your home lands depends on the house.</p>
      <h2>What moves the price</h2>
      <ul>
        <li>The length of roof edge</li>
        <li>5-inch or 6-inch gutters</li>
        <li>Aluminum or copper</li>
        <li>How many corners and downspouts there are</li>
        <li>How high off the ground the run is</li>
        <li>Add-ons like <a href="${LEAF_GUARDS}">leaf guards</a> or <a href="${SNOW_BARS}">snow bars</a></li>
      </ul>
      <h2>Repair or replace?</h2>
      <p>Most repairs are $250. A <a href="${REPAIR}">repair</a> is almost always less than replacing the run, and it is the right call when the gutter itself is sound. Replacement costs more but ends the problem when the metal is rusted, bent, undersized or separating at joints along the house.</p>
      <h2>How to get a real number</h2>
      <p>We measure the property and give you a written price before any work starts. The measurement and the written estimate are free. More on how the work goes is on our <a href="${INSTALLATION}">gutter installation</a> page.</p>`,
  },
];

/** Where the posts come in, the newest first: a list written here, or read from Pilot Light or another service. */
export const postsNow = async (): Promise<Post[]> => POSTS;
