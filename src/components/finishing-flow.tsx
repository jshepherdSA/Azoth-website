import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

// The steps after printing, as an arrow ribbon with a table of common options
// under it. Same graphic and same options as the dark band on /capabilities/cnc,
// which keeps its own copy: a change to the options there needs making here too.
const stages = [
  {
    name: "Machining",
    options: ["Stainless steels", "Alloy steels", "Titaniums", "Nickel-based alloys", "Composites"],
  },
  {
    name: "Heat Treatment",
    options: ["Solutioning", "Annealing", "HIP (hot isostatic pressing)", "Aging"],
  },
  {
    name: "Finishing",
    options: ["Cerakote / Powder coat", "PVD", "Polish", "Plating", "Passivation"],
  },
  {
    name: "Quality",
    options: [
      "Blue light scanning",
      "Keyence vision / visual inspection",
      "CMM inspection",
      "Hard gaging",
    ],
  },
];

// The options as table rows, one cell per stage (shorter columns leave blanks).
const optionRows = Array.from(
  { length: Math.max(...stages.map((stage) => stage.options.length)) },
  (_, row) => stages.map((stage) => stage.options[row] ?? ""),
);

// One stop per segment boundary, deep maroon to brand red, so the arrow edges
// read as one continuous gradient across the ribbon.
const edgeStops = ["#600004", "#7e060b", "#9c0d13", "#b9131a", "#d71921"];

// How far each arrow overlaps the one before it, which is also its point depth.
const OVERLAP = 26;

export function FinishingFlow() {
  return (
    <section className="bg-ink py-20 text-white">
      <div className="container-az">
        <div className="max-w-3xl">
          <Eyebrow>After Printing</Eyebrow>
          <h2 id="finishing-heading" className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Machining, Heat Treatment, Finishing and Quality
          </h2>
        </div>

        {/* The arrows are the column headers of the table, so both sit in one
            scroll container and share the same column widths. */}
        <div
          className="mt-14 overflow-x-auto"
          role="region"
          aria-labelledby="finishing-heading"
          tabIndex={0}
        >
          <div className="min-w-[720px]">
            <div className="flex" aria-hidden>
              {stages.map((stage, i) => {
                const point = `calc(100% - ${OVERLAP}px)`;
                const clip =
                  i === 0
                    ? `polygon(0 0, ${point} 0, 100% 50%, ${point} 100%, 0 100%)`
                    : `polygon(${OVERLAP}px 50%, 0 0, ${point} 0, 100% 50%, ${point} 100%, 0 100%)`;
                return (
                  <div
                    key={stage.name}
                    className="h-16 flex-1 p-[3px]"
                    style={{
                      marginLeft: i > 0 ? -OVERLAP : 0,
                      clipPath: clip,
                      background: `linear-gradient(90deg, ${edgeStops[i]}, ${edgeStops[i + 1]})`,
                    }}
                  >
                    <div
                      className="flex h-full w-full items-center justify-center bg-ink px-6 text-center text-sm font-bold leading-tight text-white sm:text-base"
                      style={{ clipPath: clip }}
                    >
                      {stage.name}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Because the arrows overlap, their centers drift from the column
                centers. Each cell pads one side to line its text up again. The
                real headers are kept for screen readers. */}
            <table className="mt-3 w-full table-fixed border-collapse text-center">
              <thead className="sr-only">
                <tr>
                  {stages.map((stage) => (
                    <th key={stage.name} scope="col">
                      {stage.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {optionRows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, i) => {
                      const shift = (OVERLAP / (2 * stages.length)) * (stages.length - 1 - 2 * i);
                      return (
                        <td
                          key={stages[i].name}
                          className="border-b border-white/10 py-3 leading-relaxed text-white/70"
                          style={{
                            paddingLeft: 8 + Math.max(0, 2 * shift),
                            paddingRight: 8 + Math.max(0, -2 * shift),
                          }}
                        >
                          {cell}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-sm text-white/50">
          A sample of common options. See the{" "}
          <Link href="/materials" className="link-az">
            full materials list
          </Link>
          , our{" "}
          <Link href="/capabilities/post-processing" className="link-az">
            finishing and post-processing
          </Link>{" "}
          services and our{" "}
          <Link href="/capabilities/quality" className="link-az">
            quality inspection
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
