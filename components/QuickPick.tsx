import { getMakers, text, type FieldKey } from "@/lib/makers";
import { Refs } from "./MakerCard";

// "Schnell wählen": buyer type -> what decides -> which makers publish a fitting value.
// Rows are written in the MDX page; every maker value cites its data-file field, so
// the reader can follow it to the maker's own page.

export type PickMaker = { slug: string; note?: string };
export type PickRow = { studio: string; need: string; field: FieldKey; makers: PickMaker[] };

export function QuickPick({ rows, caption }: { rows: PickRow[]; caption: string }) {
  const bySlug = new Map(getMakers().map((m) => [m.slug, m]));
  return (
    <div className="qp">
      <table className="qp__t">
        <caption className="qp__cap">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Studiotyp</th>
            <th scope="col">Worauf es ankommt</th>
            <th scope="col">Passende Hersteller</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.studio}>
              <th scope="row">{row.studio}</th>
              <td className="qp__need">{row.need}</td>
              <td>
                <ul className="qp__makers">
                  {row.makers.map(({ slug, note }) => {
                    const m = bySlug.get(slug);
                    if (!m) throw new Error(`QuickPick: no data file for maker "${slug}"`);
                    return (
                      <li key={slug} className={m.isOperator ? "qp__op" : undefined}>
                        <a href={`#hersteller-${slug}`}>{text(m, "name")}</a>
                        {note && <span className="qp__note">{note}</span>}
                        {note && <Refs maker={m} field={row.field} />}
                      </li>
                    );
                  })}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <style href="quick-pick" precedence="default">
        {CSS}
      </style>
    </div>
  );
}

const CSS = `
.qp { margin: 20px 0 28px; }
.qp__t { width: 100%; border-collapse: collapse; border-top: 2px solid var(--rule); border-bottom: 2px solid var(--rule); font-size: 0.9375rem; }
.qp__cap { caption-side: top; text-align: left; padding: 0 0 8px; font-size: 0.8125rem; font-weight: 600; color: var(--violet); }
.qp__t th, .qp__t td { text-align: left; vertical-align: top; padding: 11px 14px 11px 0; border-bottom: 1px solid var(--hair); }
.qp__t thead th { font-size: 0.75rem; font-weight: 500; color: var(--ink-2); padding-top: 8px; padding-bottom: 8px; border-bottom: 1px solid var(--rule); }
.qp__t tbody tr:last-child > * { border-bottom: 0; }
.qp__t tbody th { width: 24%; font-weight: 700; line-height: 1.3; }
.qp__need { width: 30%; color: var(--ink-2); line-height: 1.4; }
.qp__makers { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.qp__makers li { line-height: 1.35; }
.qp__makers a { font-weight: 600; }
.qp__note { margin-left: 6px; font-family: var(--mono); font-size: 0.75rem; color: var(--ink-2); }
.qp__op a { color: var(--violet); }
@media (max-width: 760px) {
  .qp__t thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .qp__t tr { display: block; padding: 12px 0; border-bottom: 1px solid var(--hair); }
  .qp__t tbody tr:last-child { border-bottom: 0; }
  .qp__t th, .qp__t td { display: block; width: auto !important; padding: 2px 0; border: 0; }
  .qp__t tbody th { font-size: 1rem; }
  .qp__need { margin-bottom: 6px; font-size: 0.875rem; }
}
`;
