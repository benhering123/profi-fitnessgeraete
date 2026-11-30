import type { Metadata } from "next";
import { Byline } from "../_components/byline";
import { breadcrumbs, graph, organization } from "@/lib/schema";

// Last content change of this page (git log -1 --format=%cs). Shown in the byline
// and read by app/sitemap.ts as lastModified; update it whenever the text changes.
const MODIFIED = "2026-11-30";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Anbieterkennzeichnung nach § 5 DDG: Telju Fitness BeNeLux B.V., Havenkant 2, Moerdijk. KvK 92601855, USt-IdNr. NL866112881B01.",
  alternates: { canonical: "/impressum" },
};

type Row = { label: string; value: React.ReactNode; mono?: boolean };

const IDENTITY: Row[] = [
  {
    label: "Diensteanbieter",
    value: (
      <>
        Telju Fitness BeNeLux B.V.
        <br />
        Havenkant 2, 4781 AA Moerdijk, Niederlande
      </>
    ),
  },
  { label: "Vertretungsberechtigt", value: "Geschäftsführer: Damian Stal, Jan Willem van der Klis" },
  { label: "Telefon", value: <a href="tel:+31618484802">+31 6 18484802</a>, mono: true },
  { label: "E-Mail", value: <a href="mailto:info@telju.de">info@telju.de</a>, mono: true },
  { label: "Handelsregister", value: "Kamer van Koophandel (niederländisches Handelsregister)" },
  { label: "KvK-Nummer", value: "92601855", mono: true },
  { label: "USt-IdNr.", value: "NL866112881B01", mono: true },
  {
    label: "Inhaltlich verantwortlich (§ 18 Abs. 2 MStV)",
    value: (
      <>
        Ben Heringhaus, Telju Fitness BeNeLux B.V.
        <br />
        Havenkant 2, 4781 AA Moerdijk, Niederlande
      </>
    ),
  },
];

export default function ImpressumPage() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(breadcrumbs([{ name: "Startseite", path: "/" }, { name: "Impressum", path: "/impressum" }])) }} />
      <h1 className="lead">Impressum</h1>
      <Byline author="Redaktion" date={MODIFIED} />

      <div className="body">
        <p>Dieses Blatt enthält die Angaben nach § 5 DDG.</p>
      </div>

      <section className="block" aria-labelledby="anbieter">
        <h2 id="anbieter">Anbieterkennzeichnung</h2>
        <table className="grid">
          <tbody>
            {IDENTITY.map((row) => (
              <tr key={row.label}>
                <th scope="row" data-label="Feld">
                  {row.label}
                </th>
                <td data-label="Angabe" className={row.mono ? "value" : undefined}>
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="block" aria-labelledby="konflikt">
        <h2 id="konflikt">Interessenkonflikt</h2>
        <p className="note">
          Telju Fitness BeNeLux B.V. ist selbst Hersteller und gehört zu den Anbietern, die diese Seite
          vergleicht.
        </p>
      </section>

      <section className="block" aria-labelledby="streit">
        <h2 id="streit">Streitbeilegung</h2>
        <p className="note">
          Diese Seite richtet sich nur an Unternehmen. Zu einem Verfahren vor einer Verbraucherschlichtungsstelle
          sind wir weder verpflichtet noch bereit.
        </p>
      </section>

      <section className="block" aria-labelledby="haftung">
        <h2 id="haftung">Haftung</h2>
        <p className="note">
          Wir übernehmen jeden Kennwert aus einer veröffentlichten Quelle des Herstellers und nennen das Datum
          dazu. Externe Links haben wir zum Zeitpunkt der Verlinkung geprüft.
        </p>
      </section>

      <section className="block" aria-labelledby="urheber">
        <h2 id="urheber">Urheberrecht</h2>
        <p className="note">Wer Texte oder Tabellen dieser Seite kopieren will, braucht dafür unsere Zustimmung.</p>
      </section>
    </article>
  );
}
