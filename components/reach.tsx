import { business } from "@/lib/d-d-seamless-gutters";
import { ADDRESS_LINES, CALL, DIRECTIONS, WRITE } from "@/lib/links";
import { Anchor } from "./button";

/** Where they are and how to reach them. */
export function Reach() {
  return (
    <address>
      <p>
        <Anchor href={DIRECTIONS}>
          {ADDRESS_LINES.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </Anchor>
      </p>
      <p>
        <Anchor href={CALL}>{business.phone}</Anchor>
        <Anchor href={WRITE}>{business.email}</Anchor>
      </p>
    </address>
  );
}
