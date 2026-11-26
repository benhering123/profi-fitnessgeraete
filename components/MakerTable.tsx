import { COLUMNS, dataMonth, getMakers, text, type Maker } from "@/lib/makers";
import { graph, SITE_URL } from "@/lib/schema";
import { Refs, SourceList } from "./MakerCard";

function itemList(makers: Maker[], pagePath: string) {
  return {
    "@type": "ItemList",
    name: "Hersteller gewerblicher Fitnessgeräte im Vergleich",
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: makers.length,
    itemListElement: makers.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}${pagePath}#hersteller-${m.slug}`,
      item: {
        "@type": "Organization",
        name: text(m, "name"),
        url: new URL(m.fields.name.sources[0]).origin,
      },
    })),
  };
}

/** Overview table of all makers, built from the data files, with sources and schema. */
export function MakerTable({ pagePath = "/profi-fitnessgeraete" }: { pagePath?: string }) {
  const makers = getMakers();
  return (
    <div className="mt">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(itemList(makers, pagePath)) }} />
      <p className="mt__stand">Daten der Hersteller von deren Websites, Stand {dataMonth(makers)}.</p>
      <div className="mt__scroll" role="region" aria-label="Übersichtstabelle, seitlich scrollbar" tabIndex={0}>
        <table className="mt__t">
          <caption className="mt__cap">Übersicht: {makers.length} Hersteller, Kennwerte für gewerbliche Studios</caption>
          <thead>
            <tr>
              <th scope="col">Hersteller</th>
              {COLUMNS.map((c) => (
                <th scope="col" key={c.key}>
                  {c.label}
                  {c.unit && <span className="mt__unit">{c.unit}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {makers.map((m) => (
              <tr key={m.slug} className={m.isOperator ? "mt__op" : undefined}>
                <th scope="row">
                  <a href={`#hersteller-${m.slug}`}>{text(m, "name")}</a>
                  {m.isOperator && <span className="mt__tag">Betreiber dieser Website</span>}
                </th>
                {COLUMNS.map((c) => {
                  const s = c.read(m);
                  return (
                    <td key={c.key} data-state={s.state} data-col={c.key}>
                      <span className="mt__v">{s.text}</span>
                      {s.state !== "na" && <Refs maker={m} field={s.field} />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt__notes">
        <p>
          <strong>Nicht angegeben</strong> heißt: Der Hersteller nennt diesen Wert auf seinen Seiten nicht. Ob es die
          Leistung trotzdem gibt, ist damit offen. Fragen Sie im Angebotsgespräch danach.
        </p>
        <p>
          <strong>Auf Anfrage</strong> heißt: Der Hersteller veröffentlicht keine Preise und nennt sie erst im Angebot.
        </p>
        <p>
          <strong>Max. Steckgewicht</strong> ist der schwerste Gewichtsstapel, den der Hersteller für eines seiner
          Geräte nennt, auch wenn er nur als Option lieferbar ist. <strong>Rahmengarantie</strong> zeigt die erste Frist,
          die der Hersteller für den Rahmen nennt. Gelten für Kraft- und Cardiogeräte verschiedene Fristen, stehen beide
          in der Karte des Herstellers.
        </p>
        <p>Die Zahlen in eckigen Klammern führen direkt zur Quelle jedes Werts.</p>
      </div>

      <details className="mt__srcs">
        <summary>Quellen zur Übersichtstabelle</summary>
        {makers.map((m) => (
          <section key={m.slug}>
            <h4>{text(m, "name")}</h4>
            <SourceList maker={m} />
          </section>
        ))}
      </details>

      <p className="mt__tm">
        Alle genannten Marken und Produktnamen gehören ihren Inhabern. Die Nennung dient nur dem Vergleich der
        Geräte. Außer mit Telju Fitness steht diese Website mit keinem der genannten Hersteller in Verbindung.
      </p>

      <style href="maker-table" precedence="default">
        {CSS}
      </style>
    </div>
  );
}

// Component-scoped styles; React hoists and de-duplicates them by href.
const CSS = `
.mt { margin: 16px 0 32px; }
.body .mt__stand, .mt__stand { margin: 0 0 10px; font-family: var(--mono); font-size: 0.75rem; color: var(--ink-2); }
.mt__scroll { max-width: 100%; overflow-x: auto; overscroll-behavior-x: contain; border-top: 2px solid var(--rule); border-bottom: 2px solid var(--rule); background: var(--sheet); }
.mt__scroll:focus-visible { outline-offset: -2px; }
.mt__t { border-collapse: separate; border-spacing: 0; min-width: 1240px; width: 100%; font-size: 0.875rem; }
.mt__cap { caption-side: top; text-align: left; padding: 8px 0; font-size: 0.8125rem; font-weight: 600; color: var(--violet); }
.mt__t th, .mt__t td { text-align: left; vertical-align: top; padding: 9px 12px; border-bottom: 1px solid var(--hair); }
.mt__t thead th { font-size: 0.75rem; font-weight: 600; line-height: 1.3; color: var(--ink); background: var(--violet-tint);
  border-bottom: 1px solid var(--rule); white-space: normal; }
.mt__unit { display: block; font-family: var(--mono); font-size: 0.625rem; font-weight: 400; color: var(--ink-2); }
.mt__t tbody tr:last-child > * { border-bottom: 0; }
.mt__t tbody th { font-weight: 700; min-width: 9.5rem; }
.mt__t tbody th a { text-decoration: none; }
.mt__t tbody th a:hover { text-decoration: underline; }
.mt__t th:first-child { position: sticky; left: 0; z-index: 1; background: var(--sheet); border-right: 1px solid var(--rule); }
.mt__t thead th:first-child { background: var(--violet-tint); z-index: 2; }
.mt__op > * { background: #ebe4f1; }
.mt__t .mt__op th:first-child { background: #ebe4f1; }
.mt__tag { display: block; margin-top: 2px; font-size: 0.6875rem; font-weight: 500; color: var(--violet); }
.mt__t td { font-family: var(--mono); font-size: 0.8125rem; line-height: 1.45; }
.mt__t td:not([data-col="werk"]) .mt__v { white-space: nowrap; }
.mt__t td[data-col="werk"] { min-width: 13rem; }
.mt__t td[data-state="na"] .mt__v { color: var(--ink-2); font-style: italic; }
.mt__t td[data-state="ja"] .mt__v::before, .mt__t td[data-state="nein"] .mt__v::before {
  content: ""; display: inline-block; width: 9px; height: 9px; margin-right: 6px; border: 1.5px solid var(--violet); vertical-align: -0.02em; }
.mt__t td[data-state="ja"] .mt__v::before { background: var(--violet); }
.mt__notes { margin-top: 14px; max-width: var(--measure); font-size: 0.875rem; color: var(--ink-2); }
.body .mt__notes p, .mt__notes p { margin: 0 0 0.6em; font-size: 0.875rem; }
.mt__notes strong { color: var(--ink); font-family: var(--mono); font-size: 0.8125rem; font-weight: 500; }
.mt__srcs { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--hair); font-size: 0.8125rem; }
.mt__srcs summary { cursor: pointer; font-weight: 600; min-height: 32px; display: flex; align-items: center; }
.mt__srcs h4 { margin: 12px 0 2px; font-size: 0.8125rem; }
.body .mt__tm, .mt__tm { margin: 16px 0 0; padding-top: 10px; border-top: 1px solid var(--hair); font-size: 0.75rem; color: var(--ink-2); max-width: var(--measure); }
`;
