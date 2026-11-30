import { Byline } from "./_components/byline";
import { breadcrumbs, graph, organization } from "@/lib/schema";

// Last content change of this page (git log -1 --format=%cs). Shown in the byline
// and read by app/sitemap.ts as lastModified; update it whenever the text changes.
const MODIFIED = "2026-11-26";

const TOPICS = [
  { topic: "Gewerblich oder Heimgebrauch", scope: "Welche Bauart ein Studio braucht und warum", status: "in Arbeit" },
  { topic: "Kennwerte", scope: "Welche technischen Angaben Sie vor dem Kauf vergleichen sollten", status: "in Arbeit" },
  { topic: "Haltbarkeit", scope: "Woran Sie erkennen, wie lange ein Gerät im Studio hält", status: "in Arbeit" },
];

export default function Home() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(organization()) }} />
      <h1 className="lead">Profi-Fitnessgeräte für Studios: Bauart, Kennwerte, Haltbarkeit</h1>
      <Byline author="Jay Whey" date={MODIFIED} />

      <div className="body">
        <p>
          Ein Heimgerät und ein Studiogerät sehen sich oft ähnlich. Im Studio trainieren viele Menschen am
          Tag an derselben Maschine, oft rund um die Uhr. Diese Seite erklärt, woran Sie
          gewerbliche Bauart erkennen und welche Angaben Sie vor dem Kauf prüfen sollten.
        </p>
        <p>
          Jeder Wert nennt seine Quelle und das Datum, an dem wir ihn geprüft haben. Fehlt eine Angabe des
          Herstellers, steht dort „nicht angegeben“.
        </p>
        <p>
          Die Kennwerte der elf verglichenen Hersteller stehen unter{" "}
          <a href="/profi-fitnessgeraete">Profi-Fitnessgeräte im Vergleich</a>.
        </p>
      </div>

      <section aria-labelledby="inhalt-titel" className="block">
        <h2 id="inhalt-titel">Was diese Seite behandelt</h2>
        <table className="grid">
          <thead>
            <tr>
              <th scope="col">Thema</th>
              <th scope="col">Worum es geht</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {TOPICS.map((row) => (
              <tr key={row.topic}>
                <th scope="row" data-label="Thema">
                  {row.topic}
                </th>
                <td data-label="Worum es geht">{row.scope}</td>
                <td data-label="Status">
                  <span className="mark mark--open">{row.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-labelledby="lesen-titel" className="block">
        <h2 id="lesen-titel">So lesen Sie unsere Tabellen</h2>
        <p className="note">
          Jede Zeile hat vier Felder. Die Zeile unten ist ein Muster und enthält keine echten Werte.
        </p>
        <table className="grid grid--sample">
          <caption>Musterzeile</caption>
          <thead>
            <tr>
              <th scope="col">Kennwert</th>
              <th scope="col">Wert</th>
              <th scope="col">Quelle</th>
              <th scope="col">Geprüft</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" data-label="Kennwert">
                Größtes Steckgewicht
              </th>
              <td data-label="Wert" className="value">
                nicht angegeben
              </td>
              <td data-label="Quelle">Seite des Herstellers</td>
              <td data-label="Geprüft" className="value">
                TT.MM.JJJJ
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </article>
  );
}
