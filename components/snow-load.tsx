// The same metal roof in winter, with snow bars and without them.

import { GutterRun, MetalRoof, Slabs } from "./drawn";

const WIDE = 480;
const TALL = 340;
const EAVE = 176;
const GROUND = 322;

const House = () => (
  <>
    <path d={`M0 0H${WIDE}V${TALL}H0Z`} fill="var(--sky-dusk)" />
    <path d={`M20 ${EAVE}H460V${GROUND}H20Z`} fill="var(--snow-page)" />
    <path d={Array.from({ length: 9 }, (_, i) => `M20 ${EAVE + 14 + i * 15}H460`).join("")} stroke="var(--line)" strokeWidth="1.5" />
    <path d={`M318 218H378V${GROUND}H318Z`} fill="var(--navy)" stroke="var(--siding)" strokeWidth="6" />
    <path d="M328 230H368V262H328Z" fill="var(--glass)" />
    <circle cx="368" cy="280" r="3" fill="var(--metal)" />
    <path d="M70 224H150V276H70Z" fill="var(--glass)" stroke="var(--siding)" strokeWidth="6" />
    <path d="M110 224V276M70 250H150" stroke="var(--siding)" strokeWidth="3" />
    <MetalRoof wide={WIDE} tall={EAVE} />
  </>
);

const HANGERS = [50, 145, 240, 335, 430];
const RIBS = [20, 100, 180, 260, 340, 420];

/** Two rows, each holding its own share. The gutter stays straight, and the door stays clear. */
function Held() {
  return (
    <>
      <House />
      <path d="M0 0H480V66H0Z" fill="var(--snow)" />
      <path d="M0 108C36 96 70 106 108 100C150 94 190 108 232 101C276 94 318 107 360 100C402 94 440 106 480 99V144H0Z" fill="var(--snow)" stroke="var(--snow-shade)" strokeWidth="2" />
      {[66, 144].map((y) => (
        <g key={y}>
          <path d={`M0 ${y - 5}H480V${y}H0Z`} fill="var(--snow-shade)" />
          <path d={RIBS.map((x) => `M${x - 5} ${y - 4}h10v20h-10Z`).join("")} fill="var(--trim)" />
          <path d={`M0 ${y}H480V${y + 9}H0Z`} fill="var(--metal)" />
          <path d={`M0 ${y + 1.5}H480`} stroke="var(--snow)" strokeWidth="2" />
          <path d={`M0 ${y + 8.5}H480`} stroke="var(--trim)" strokeWidth="2" />
        </g>
      ))}
      <GutterRun path={`M4 ${EAVE + 14}H476`} />
      <path d={HANGERS.map((x) => `M${x} ${EAVE - 2}h9v32h-9Z`).join("")} fill="var(--finish-soft)" stroke="var(--finish-line)" />
      <path d={`M0 ${GROUND}C70 314 130 320 200 316C270 312 350 322 480 315V${TALL}H0Z`} fill="var(--snow)" />
    </>
  );
}

const FALLING = [
  { top: "M196 206L236 190L286 197L294 214L248 224L206 220Z", edge: "M206 220L248 224L294 214V228L249 239L206 234L196 218V206Z" },
  { top: "M150 240L172 231L192 238L184 250L160 252Z", edge: "M160 252L184 250L192 238V247L184 260L160 262L150 250V240Z" },
  { top: "M398 226L424 214L450 224L440 238L410 240Z", edge: "M410 240L440 238L450 224V235L440 250L410 252L398 238V226Z" },
];

const LANDED = [
  { top: "M214 290L262 272L320 276L336 294L280 304L226 302Z", edge: "M226 302L280 304L336 294V308L282 320L226 316L214 304V290Z" },
  { top: "M330 282L372 262L418 274L424 292L380 300L340 296Z", edge: "M340 296L380 300L424 292V306L382 315L340 310L330 296V282Z" },
];

/** The whole sheet let go. It took the gutter off at one end, and it lies in front of the door. */
function LetGo() {
  return (
    <>
      <House />
      <path d="M0 0H480V24L452 30L410 22L366 34L330 25L286 36L240 27L196 37L150 26L104 35L60 25L22 33L0 28Z" fill="var(--snow-shade)" />
      <path d="M0 0H480V16L452 22L410 14L366 26L330 17L286 28L240 19L196 29L150 18L104 27L60 17L22 25L0 20Z" fill="var(--snow)" />
      <GutterRun path={`M4 ${EAVE + 14}H120L150 ${EAVE + 22}L438 ${EAVE + 104}`} />
      <path d={`M50 ${EAVE - 2}h9v32h-9Z`} fill="var(--finish-soft)" stroke="var(--finish-line)" />
      <path d="M0 0h9v32h-9Z" transform={`translate(240 ${EAVE - 6}) rotate(28)`} fill="var(--finish-soft)" stroke="var(--finish-line)" />
      <path d="M0 0h9v32h-9Z" transform={`translate(424 ${EAVE - 4}) rotate(-34)`} fill="var(--finish-soft)" stroke="var(--finish-line)" />
      <Slabs slabs={FALLING} />
      <path d={`M0 ${GROUND}C60 316 130 318 176 306C230 286 300 280 350 278C404 278 440 300 480 304V${TALL}H0Z`} fill="var(--snow)" stroke="var(--snow-shade)" strokeWidth="2" />
      <Slabs slabs={LANDED} />
    </>
  );
}

export function SnowLoad() {
  return (
    <div data-snow-load>
      {[
        { says: "With snow bars", Scene: Held },
        { says: "Without snow bars", Scene: LetGo },
      ].map(({ says, Scene }) => (
        <figure key={says}>
          <svg viewBox={`0 0 ${WIDE} ${TALL}`} aria-hidden="true">
            <Scene />
          </svg>
          <figcaption>{says}</figcaption>
        </figure>
      ))}
    </div>
  );
}
