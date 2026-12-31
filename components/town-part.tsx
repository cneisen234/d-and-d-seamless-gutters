import type { Photo } from "@/lib/photo";
import type { Block, Part, Phrase } from "@/lib/town-page";
import { Phrases } from "./phrases";
import { RoofPhoto } from "./roof-photo";
import { SmallTitle, Title } from "./title";

type Table = Extract<Block, { kind: "table" }>;
type Said = Exclude<Block, Table>;

const isTable = (block: Block): block is Table => block.kind === "table";
const isSaid = (block: Block): block is Said => !isTable(block);

/** More letters than this, and a line reads as a sentence. */
const SHORT = 75;
const lettersOf = (item: Phrase[]) => item.reduce((sum, phrase) => sum + (typeof phrase === "string" ? phrase : (phrase.words ?? "")).length, 0);

/** Paragraphs, lists, and steps in their order, down one column. */
function Blocks({ blocks }: { blocks: Said[] }) {
  return (
    <div className="stack">
      {blocks.map((block, i) => {
        if (block.kind === "words") {
          return (
            <p key={i}>
              <Phrases of={block.words} />
            </p>
          );
        }
        const List = block.kind === "steps" ? "ol" : "ul";
        return (
          <List key={i} data-rows={block.kind} data-long={block.items.some((item) => lettersOf(item) > SHORT)}>
            {block.items.map((item, n) => (
              <li key={n}>
                <Phrases of={item} />
              </li>
            ))}
          </List>
        );
      })}
    </div>
  );
}

/** What their page has as a table: a card for each row, where each answer stands under its own heading. */
function Facts({ heads, rows }: Table) {
  return (
    <ul data-facts-of>
      {rows.map(([name, ...answers], i) => (
        <li key={i}>
          <SmallTitle>
            <span className="sr-only">{heads[0]}: </span>
            <Phrases of={name} />
          </SmallTitle>
          <dl>
            {answers.map((answer, n) => (
              <div key={n}>
                <dt>{heads[n + 1]}</dt>
                <dd>
                  <Phrases of={answer} />
                </dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
  );
}

/** One part of a town's page: its title, and a photo when it has one, beside what it says. */
export function TownPart({ part: { title, blocks }, photo }: { part: Part; photo?: Photo }) {
  const table = blocks.findIndex(isTable);
  const before = table < 0 ? blocks : blocks.slice(0, table);
  const after = table < 0 ? [] : blocks.slice(table + 1);
  return (
    <>
      <div className="beside">
        {photo ? (
          <div className="stack">
            <Title>{title}</Title>
            <RoofPhoto photo={photo} shape={4 / 3} />
          </div>
        ) : (
          <Title>{title}</Title>
        )}
        <Blocks blocks={before.filter(isSaid)} />
      </div>
      {blocks.filter(isTable).map((found, i) => (
        <Facts key={i} {...found} />
      ))}
      {after.length > 0 && <Blocks blocks={after.filter(isSaid)} />}
    </>
  );
}
