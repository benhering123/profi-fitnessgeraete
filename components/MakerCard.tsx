import {
  CORRECTION_EMAIL,
  country,
  dataFileUrl,
  fmtDate,
  foundedYear,
  getMakers,
  hasCardio,
  list,
  price,
  relFor,
  shortUrl,
  text,
  type FieldKey,
  type Maker,
} from "@/lib/makers";

/** Numbered links to the sources of one field. Numbers match the maker's "Quellen" list. */
export function Refs({ maker, field }: { maker: Maker; field: FieldKey | FieldKey[] }) {
  const keys = Array.isArray(field) ? field : [field];
  const urls = [...new Set(keys.flatMap((k) => maker.fields[k].sources))];
  if (urls.length === 0) return null;
  return (
    <span className="ref">
      {urls.map((url) => {
        const n = maker.sources.indexOf(url) + 1;
        return (
          <a key={url} href={url} target="_blank" rel={relFor(url)} aria-label={`Quelle ${n}`}>
            [{n}]
          </a>
        );
      })}
    </span>
  );
}

/** Full numbered source list of one maker. */
export function SourceList({ maker, id }: { maker: Maker; id?: string }) {
  return (
    <ol className="srcs" id={id}>
      {maker.sources.map((url) => (
        <li key={url}>
          <a href={url} target="_blank" rel={relFor(url)}>
            {shortUrl(url)}
          </a>
        </li>
      ))}
    </ol>
  );
}

function Fact({ maker, field, label }: { maker: Maker; field: FieldKey; label: string }) {
  const f = maker.fields[field];
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {f.published ? (
          <>
            <span className="v">{text(maker, field)}</span> <Refs maker={maker} field={field} />
          </>
        ) : (
          <span className="v na">Nicht angegeben</span>
        )}
      </dd>
    </div>
  );
}

function summary(m: Maker): string {
  const range = hasCardio(m) ? "Kraft- und Cardiogeräten" : "Kraftgeräten";
  const from = country(m);
  const year = foundedYear(m);
  return `Hersteller von ${range}${from ? ` aus ${from}` : ""}${year ? `, am Markt seit ${year}` : ""}.`;
}

/** Buyer fit without the superlative opener the data files use ("Beste Wahl für ..."). */
function fitLine(m: Maker): string {
  return text(m, "best_fit_buyer").replace(/^Beste Wahl für\s+/, "Geeignet für ");
}

export function MakerCard({ maker, index }: { maker: Maker; index: number }) {
  const name = text(maker, "name");
  const p = price(maker);
  return (
    <article className={`mk${maker.isOperator ? " mk--op" : ""}`} id={`hersteller-${maker.slug}`}>
      <header className="mk__head">
        <span className="mk__no" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mk__name">{name}</h3>
        <p className="mk__fit">
          {fitLine(maker)} <Refs maker={maker} field="best_fit_buyer" />
        </p>
      </header>

      <p className="mk__sum">
        {summary(maker)} <Refs maker={maker} field={["country_of_origin", "founded", "product_lines_cardio"]} />
      </p>

      <dl className="mk__spec">
        <Fact maker={maker} field="production_locations" label="Werke" />
        <Fact maker={maker} field="max_stack_weight" label="Max. Steckgewicht" />
        <Fact maker={maker} field="frame_warranty" label="Rahmengarantie" />
        <Fact maker={maker} field="lead_time" label="Lieferzeit" />
        <Fact maker={maker} field="sales_model" label="Vertrieb" />
      </dl>

      <div className="mk__verdict">
        <section>
          <h4>
            Stark bei: <Refs maker={maker} field="stark_bei" />
          </h4>
          <ul>
            {list(maker, "stark_bei").map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
        <section>
          <h4>
            Weniger geeignet, wenn: <Refs maker={maker} field="weniger_geeignet_wenn" />
          </h4>
          <ul>
            {list(maker, "weniger_geeignet_wenn").map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mk__price">
        <span className="mk__label">Preis:</span>{" "}
        <strong className="v">{p.state === "anfrage" ? "auf Anfrage" : p.text}</strong>{" "}
        <Refs maker={maker} field="price_publication" />
        {maker.fields.price_publication.published && <span className="mk__pnote">{text(maker, "price_publication")}</span>}
      </p>

      <footer className="mk__foot">
        <details className="mk__src">
          <summary>
            Quellen <span className="v">({maker.sources.length})</span>, Stand{" "}
            <time dateTime={maker.checked}>{fmtDate(maker.checked)}</time>
          </summary>
          <SourceList maker={maker} id={`quellen-${maker.slug}`} />
        </details>
        <p className="mk__fix">
          Korrektur melden:{" "}
          <a href={dataFileUrl(maker)} target="_blank" rel="nofollow noopener">
            Datendatei auf GitHub
          </a>{" "}
          oder <a href={`mailto:${CORRECTION_EMAIL}?subject=${encodeURIComponent(`Korrektur: ${name}`)}`}>{CORRECTION_EMAIL}</a>
        </p>
      </footer>
      <style href="maker-card" precedence="default">
        {CSS}
      </style>
    </article>
  );
}

/** All maker cards, operator first. Place it anywhere in an MDX page. */
export function MakerCards() {
  return (
    <div className="mks">
      {getMakers().map((m, i) => (
        <MakerCard key={m.slug} maker={m} index={i} />
      ))}
    </div>
  );
}

// Component-scoped styles; React hoists and de-duplicates them by href.
const CSS = `
.mks { display: grid; gap: 0; margin: 16px 0 32px; border-top: 2px solid var(--rule); }
.mk { padding: 20px 0 22px; border-bottom: 1px solid var(--rule); scroll-margin-top: 16px; }
.mk__head { display: grid; grid-template-columns: 3rem minmax(0, 1fr); column-gap: 12px; align-items: baseline; }
.mk__no { font-family: var(--mono); font-size: 0.8125rem; color: var(--violet); }
.mk__name { margin: 0; font-size: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem); font-weight: 700; line-height: 1.15; }
.mk .mk__fit { grid-column: 2; margin: 8px 0 0; justify-self: start; padding: 3px 8px; border: 1.5px solid var(--violet);
  color: var(--violet); font-size: 0.875rem; font-weight: 600; line-height: 1.35; max-width: 100%; }
.mk--op .mk__fit { background: var(--violet); color: var(--on-ink); }
.mk--op .mk__fit .ref a { color: var(--on-ink); }
.mk > :not(.mk__head) { margin-left: calc(3rem + 12px); }
.mk .mk__sum { margin-top: 12px; margin-bottom: 14px; max-width: var(--measure); }
.mk__spec { margin-top: 0; margin-bottom: 16px; border-top: 1px solid var(--rule); max-width: 880px; }
.mk__spec > div { display: grid; grid-template-columns: 10.5rem minmax(0, 1fr); gap: 12px; padding: 7px 0; border-bottom: 1px solid var(--hair); }
.mk__spec dt { font-size: 0.75rem; font-weight: 500; color: var(--ink-2); padding-top: 0.2em; }
.mk__spec dd { margin: 0; font-family: var(--mono); font-size: 0.8125rem; line-height: 1.5; overflow-wrap: anywhere; }
.mk .na { color: var(--ink-2); }
.mk__verdict { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 32px; max-width: 880px; }
.mk__verdict h4 { margin: 0 0 6px; font-size: 0.9375rem; font-weight: 700; }
.mk__verdict ul { margin: 0 0 12px; padding-left: 1.1em; }
.mk__verdict li { margin-bottom: 0.35em; font-size: 0.9375rem; line-height: 1.45; }
.mk__verdict section:last-child li::marker { content: "– "; color: var(--ink-2); }
.mk .mk__price { margin-top: 4px; margin-bottom: 12px; max-width: var(--measure); font-size: 1rem; }
.mk__label { font-weight: 700; }
.mk__price .v { font-family: var(--mono); font-size: 0.9375rem; }
.mk__pnote { display: block; margin-top: 2px; font-size: 0.8125rem; color: var(--ink-2); }
.mk__foot { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 28px; font-size: 0.8125rem; color: var(--ink-2); }
.mk__src summary { cursor: pointer; min-height: 32px; display: flex; align-items: center; gap: 4px; }
.mk__src .v, .mk__src time { font-family: var(--mono); font-size: 0.75rem; }
.mk .mk__fix { margin: 0; font-size: 0.8125rem; }
.mk__fix a { display: inline-block; padding: 6px 0; }
.ref { white-space: nowrap; font-family: var(--mono); font-size: 0.6875rem; font-weight: 400; vertical-align: 0.25em; }
.ref a { color: var(--violet); text-decoration: none; padding: 0 1px; }
.ref a:hover { text-decoration: underline; }
.srcs { margin: 6px 0 4px; padding-left: 2.2em; font-family: var(--mono); font-size: 0.75rem; line-height: 1.5; }
.srcs li { margin-bottom: 3px; overflow-wrap: anywhere; }
.srcs li::marker { color: var(--violet); }
@media (max-width: 760px) {
  .mk__head { grid-template-columns: 2.25rem minmax(0, 1fr); }
  .mk > :not(.mk__head) { margin-left: 0; }
  .mk .mk__fit { grid-column: 1 / -1; }
  .mk__spec > div { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .mk__verdict { grid-template-columns: minmax(0, 1fr); }
}
`;
