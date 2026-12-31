/** One thing a line, each with room of its own. */
export function Rows({ rows }: { rows: string[] }) {
  return (
    <ul data-rows>
      {rows.map((row) => (
        <li key={row}>{row}</li>
      ))}
    </ul>
  );
}
