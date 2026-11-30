import type { Metadata } from "next";
import { formatDate } from "@/app/_components/byline";
import { breadcrumbs, graph, organization, person, JAY_WHEY } from "@/lib/schema";

// Last content change of this page (git log -1 --format=%cs). Shown in the byline
// and read by app/sitemap.ts as lastModified; update it whenever the text changes.
const MODIFIED = "2026-11-26";

export const metadata: Metadata = {
  title: "Jay Whey (Jan Willem van der Klis), Autor",
  description: JAY_WHEY.description,
  alternates: { canonical: "/autor/jay-whey" },
};

const PROFILES = [
  { label: "Website", href: JAY_WHEY.sameAs[0] },
  { label: "Instagram", href: JAY_WHEY.sameAs[1] },
  { label: "LinkedIn", href: JAY_WHEY.sameAs[2] },
];

export default function JayWheyPage() {
  const jsonLd = graph(
    person(JAY_WHEY),
    organization(),
    breadcrumbs([
      { name: "Startseite", path: "/" },
      { name: "Über uns", path: "/ueber-uns" },
      { name: "Jay Whey", path: "/autor/jay-whey" },
    ]),
  );

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <style href="autor" precedence="default">{CSS}</style>
      <nav className="crumbs" aria-label="Brotkrumen">
        <ol>
          <li>
            <a href="/">Startseite</a>
          </li>
          <li>
            <a href="/ueber-uns">Über uns</a>
          </li>
          <li aria-current="page">Jay Whey</li>
        </ol>
      </nav>
      <h1 className="lead">Jay Whey</h1>
      <dl className="byline">
        <div className="cell">
          <dt>Bürgerlicher Name</dt>
          <dd>Jan Willem van der Klis</dd>
        </div>
        <div className="cell">
          <dt>Funktion</dt>
          <dd>CMO, Telju Fitness BeNeLux B.V.</dd>
        </div>
        <div className="cell">
          <dt>Stand</dt>
          <dd>
            <time dateTime={MODIFIED}>{formatDate(MODIFIED)}</time>
          </dd>
        </div>
        <div className="cell cell--wide">
          <dt>Betreiber</dt>
          <dd>Betrieben von Telju Fitness BeNeLux B.V., einem der verglichenen Hersteller.</dd>
        </div>
      </dl>

      <div className="body author">
        <p>
          Jay Whey ist der Name, unter dem Jan Willem van der Klis in der niederländischen Fitnessszene über
          50.000 Follower aufgebaut hat. 2023 gründete er mit Damian Stal die Telju Fitness BeNeLux B.V., die er
          seitdem als CMO führt. Bei Telju Fitness verantwortet er Marketing und Produktpositionierung.
        </p>
        <p>
          Auf profi-fitnessgeräte.de erklärt Jay Whey Bauart, Kennwerte und Haltbarkeit gewerblicher
          Fitnessgeräte. Dazu gehört, wie viel Steckgewicht ein Gerät hat und welche Garantie für welches Bauteil
          gilt. Er schreibt für Studiobetreiber und Investoren, die vor dem Kauf Angebote prüfen.
        </p>
        <p>
          Jay Whey arbeitet für Telju Fitness. Deshalb kennzeichnet er Werte zu den eigenen Geräten als
          Herstellerangabe Telju Fitness und nennt bei jedem Wert die Quelle und das Prüfdatum.
        </p>

        <h2>Schwerpunkte</h2>
        <ul>
          <li>Kraftgeräte mit Steckgewicht und Geräte für Hantelscheiben</li>
          <li>Cardiogeräte für gewerbliche Studios</li>
          <li>Der B2B-Markt für gewerbliche Studios in den Benelux-Ländern</li>
          <li>Kaufberatung für Studiobetreiber und Investoren</li>
        </ul>

        <h2>Profile</h2>
        <ul className="profiles">
          {PROFILES.map((p) => (
            <li key={p.href}>
              <a href={p.href} target="_blank" rel="noopener me">
                {p.label}
              </a>
            </li>
          ))}
        </ul>

        <p>
          Mehr über das Unternehmen hinter dieser Website lesen Sie unter <a href="/ueber-uns">Über uns</a>. Fragen
          zu Geräten stellen Sie über das <a href="/kontakt">Kontaktformular</a>, Antwort innerhalb von 24 Stunden.
        </p>
      </div>
    </article>
  );
}

const CSS = `
.crumbs ol { list-style: none; margin: 0; padding: 8px var(--pad); display: flex; flex-wrap: wrap; gap: 4px 10px;
  font-size: 0.8125rem; color: var(--ink-2); border-bottom: 1px solid var(--hair); }
.crumbs li + li::before { content: "/"; margin-right: 10px; color: var(--hair); }
.author { padding-bottom: clamp(28px, 4vw, 48px); }
.author h2 { margin-top: 36px; padding-top: 24px; border-top: 2px solid var(--rule); }
.author ul { max-width: var(--measure); padding-left: 1.25em; margin: 0 0 1em; }
.author li { margin-bottom: 0.4em; }
.author .profiles { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px 24px; }
.author .profiles a { display: inline-block; padding: 10px 0; font-weight: 600; }
`;
