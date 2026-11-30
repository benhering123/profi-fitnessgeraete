import type { Metadata } from "next";
import { Byline, formatDate } from "../_components/byline";
import { breadcrumbs, graph, organization } from "@/lib/schema";

// Last content change of this page (git log -1 --format=%cs). Shown in the byline
// and read by app/sitemap.ts as lastModified; update it whenever the text changes.
const MODIFIED = "2026-11-27";

export const metadata: Metadata = {
  title: "Datenschutzhinweise",
  description:
    "Datenblatt zum Datenschutz: Hosting bei Vercel, Vercel Web Analytics ohne Cookies, Kontaktformular über Formspree, Ihre Rechte nach DSGVO.",
  alternates: { canonical: "/datenschutz" },
};

type Spec = [label: string, value: React.ReactNode];

function SpecTable({ caption, rows }: { caption: string; rows: Spec[] }) {
  return (
    <table className="grid">
      <caption>{caption}</caption>
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row" data-label="Feld">
              {label}
            </th>
            <td data-label="Angabe">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const ANALYTICS_FIELDS = [
  "Zeitpunkt",
  "Seiten-URL",
  "Referrer",
  "Land, Region, Stadt",
  "Betriebssystem und Version",
  "Browser und Version",
  "Gerätetyp",
];

export default function DatenschutzPage() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(breadcrumbs([{ name: "Startseite", path: "/" }, { name: "Datenschutz", path: "/datenschutz" }])) }} />
      <h1 className="lead">Datenschutzhinweise</h1>
      <Byline author="Redaktion" date={MODIFIED} />

      <div className="body">
        <p>Dieses Blatt zeigt, welche Daten beim Besuch dieser Seite anfallen und wer sie verarbeitet.</p>
      </div>

      <section className="block" aria-labelledby="verantwortlich">
        <h2 id="verantwortlich">Verantwortlicher</h2>
        <SpecTable
          caption="Verantwortliche Stelle"
          rows={[
            ["Name", "Telju Fitness BeNeLux B.V."],
            ["Anschrift", "Havenkant 2, 4781 AA Moerdijk, Niederlande"],
            ["Telefon", <a href="tel:+31618484802" key="t">+31 6 18484802</a>],
            ["E-Mail", <a href="mailto:info@telju.de" key="m">info@telju.de</a>],
          ]}
        />
        <p className="note" style={{ marginTop: 16 }}>
          Einen Datenschutzbeauftragten haben wir nicht benannt. Fragen zum Datenschutz richten Sie an
          info@telju.de.
        </p>
      </section>

      <section className="block" aria-labelledby="hosting">
        <h2 id="hosting">Hosting</h2>
        <SpecTable
          caption="Hosting"
          rows={[
            ["Anbieter", "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, USA"],
            ["Verarbeitet", "Anfragedaten bei jedem Abruf, darunter Ihre IP-Adresse"],
            [
              "Übermittlung USA",
              "EU-U.S. Data Privacy Framework (Zertifizierung von Vercel); EU-Standardvertragsklauseln im Vertrag zur Auftragsverarbeitung (Beschluss der Kommission 2021/914)",
            ],
            ["Rechtsgrundlage", "Art. 6 Abs. 1 lit. f DSGVO"],
          ]}
        />
        <p className="note" style={{ marginTop: 16 }}>
          Vercel braucht diese Daten, um Ihnen die Seiten auszuliefern.
        </p>
      </section>

      <section className="block" aria-labelledby="messung">
        <h2 id="messung">Reichweitenmessung</h2>
        <SpecTable
          caption="Vercel Web Analytics"
          rows={[
            ["Cookies", "keine"],
            ["Wiedererkennung", "Hashwert, berechnet aus der eingehenden Anfrage"],
            ["Sitzung", "wird nach 24 Stunden verworfen"],
            ["Erfasste Felder", (
              <ul key="f" style={{ margin: 0, paddingLeft: "1.1rem" }}>
                {ANALYTICS_FIELDS.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )],
            ["Rechtsgrundlage", "Art. 6 Abs. 1 lit. f DSGVO"],
            ["Unser Interesse", "wissen, welche Seiten gelesen werden"],
          ]}
        />
        <p className="note" style={{ marginTop: 16 }}>
          Ein Profil über mehrere Websites hinweg legt Vercel nicht an.
        </p>
      </section>

      <section className="block" aria-labelledby="formular">
        <h2 id="formular">Kontaktformular</h2>
        <SpecTable
          caption="Formspree"
          rows={[
            ["Auftragsverarbeiter", "Formspree, Inc. (USA, team@formspree.io)"],
            [
              "Felder",
              "Name, Unternehmen (optional), E-Mail, Telefon (Pflicht), Gerätetyp oder Kennwert (optional), Nachricht",
            ],
            ["Rechtsgrundlage", "Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Anfrage)"],
            ["Übermittlung USA", "EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO), nach Angabe von Formspree"],
          ]}
        />
        <p className="note" style={{ marginTop: 16 }}>
          Ihr Browser schickt das <a href="/kontakt">Formular</a> direkt an Formspree. Formspree leitet die
          Anfrage per E-Mail an uns weiter. Auf dieser Website bleibt davon keine Kopie.
        </p>
      </section>

      <section className="block" aria-labelledby="cookies">
        <h2 id="cookies">Cookies</h2>
        <p className="note">Diese Website setzt keine Cookies.</p>
      </section>

      <section className="block" aria-labelledby="dauer">
        <h2 id="dauer">Speicherdauer</h2>
        <p className="note">
          Vercel Web Analytics verwirft die Besuchssitzung nach 24 Stunden. Ihre Anfrage aus dem Formular
          behalten wir nur, solange wir sie bearbeiten. Länger bleibt sie nur, wenn ein Vertrag folgt oder eine
          gesetzliche Aufbewahrungsfrist gilt.
        </p>
      </section>

      <section className="block" aria-labelledby="rechte">
        <h2 id="rechte">Rechte der Betroffenen</h2>
        <SpecTable
          caption="Art. 15 bis 21 DSGVO"
          rows={[
            ["Auskunft", "Art. 15"],
            ["Berichtigung", "Art. 16"],
            ["Löschung", "Art. 17"],
            ["Einschränkung", "Art. 18"],
            ["Datenübertragbarkeit", "Art. 20"],
            ["Widerspruch", "Art. 21"],
          ]}
        />
        <p className="note" style={{ marginTop: 16 }}>
          Schreiben Sie dazu an info@telju.de. Sie können sich auch bei einer Aufsichtsbehörde beschweren. Für
          uns als niederländisches Unternehmen ist die Autoriteit Persoonsgegevens federführend. Sie können sich
          aber an die Behörde in Ihrem eigenen Bundesland wenden.
        </p>
        <p className="note">
          Stand: <time dateTime={MODIFIED}>{formatDate(MODIFIED)}</time>
        </p>
      </section>
    </article>
  );
}
