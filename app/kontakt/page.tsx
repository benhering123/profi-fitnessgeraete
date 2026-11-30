import type { Metadata } from "next";
import { Byline } from "../_components/byline";
import { ContactForm } from "@/components/ContactForm";
import { breadcrumbs, graph, organization } from "@/lib/schema";

// Last content change of this page (git log -1 --format=%cs). Shown in the byline
// and read by app/sitemap.ts as lastModified; update it whenever the text changes.
const MODIFIED = "2026-11-26";

export const metadata: Metadata = {
  title: "Anfrage zu Kennwerten | Kontakt",
  description:
    "Kennwert prüfen oder Haltbarkeitsfrage klären, bevor Sie gewerbliche Fitnessgeräte kaufen. Telefon Pflicht, Antwort innerhalb von 24 Stunden.",
  alternates: { canonical: "/kontakt" },
};

// Form styles live with the only page that renders the form.
const styles = `
.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 18rem);
  border-top: 1px solid var(--hair);
}
.contact-layout > * { padding: clamp(24px, 4vw, 40px) var(--pad); min-width: 0; }
.contact-layout > aside { border-left: 1px solid var(--rule); background: var(--ground); }

.response-sheet h2 { font-size: 1.125rem; margin-bottom: 12px; }
.response-sheet h2 span {
  display: inline-block; padding: 2px 8px; border: 1.5px solid var(--violet); color: var(--violet);
}
.response-sheet dl { margin: 0; }
.response-sheet dl > div { padding: 10px 0; border-top: 1px solid var(--hair); }
.response-sheet dt { font-size: 0.75rem; font-weight: 500; color: var(--ink-2); }
.response-sheet dd { margin: 2px 0 0; font-family: var(--mono); font-size: 0.875rem; overflow-wrap: anywhere; }

.spec-form__table { width: 100%; border-collapse: collapse; border-top: 2px solid var(--rule); }
.spec-form__table th, .spec-form__table td {
  text-align: left; vertical-align: top; padding: 12px 16px 12px 0; border-bottom: 1px solid var(--hair);
}
.spec-form__table th { width: 32%; font-weight: 700; }
.spec-form__table label { display: block; }
.spec-form__req {
  display: block; margin-top: 2px; font-family: var(--mono); font-size: 0.6875rem; font-weight: 400;
  color: var(--violet);
}
.spec-form input, .spec-form textarea {
  width: 100%; min-height: 44px; font: inherit; font-family: var(--mono); font-size: 0.9375rem;
  color: var(--ink); background: #fff; border: 1px solid var(--ink-2); border-radius: 0; padding: 10px 12px;
}
.spec-form textarea { resize: vertical; font-family: var(--sans); font-size: 1rem; }
.spec-form input:focus-visible, .spec-form textarea:focus-visible {
  outline: 2px solid var(--violet); outline-offset: 0; border-color: var(--violet);
}
.spec-form__hint { display: block; margin-top: 6px; font-size: 0.8125rem; color: var(--ink-2); }
.spec-form__note { margin: 16px 0; max-width: var(--measure); font-size: 0.875rem; color: var(--ink-2); }
.spec-form__submit {
  min-height: 48px; padding: 12px 24px; font: inherit; font-weight: 700; color: var(--on-ink);
  background: var(--ink); border: 0; border-radius: 0; cursor: pointer; touch-action: manipulation;
}
.spec-form__submit:hover { background: var(--violet); }
.spec-form__submit:disabled { opacity: 0.7; cursor: progress; }
.form-result { border: 1.5px solid var(--violet); padding: 12px 16px; margin: 0 0 16px; background: #fff; }
.form-result--ok { background: var(--violet-tint); }
.form-result__key { font-family: var(--mono); font-size: 0.75rem; color: var(--violet); }
.form-result p { margin: 4px 0 0; }

@media (max-width: 760px) {
  .contact-layout { grid-template-columns: minmax(0, 1fr); }
  .contact-layout > aside { border-left: 0; border-bottom: 1px solid var(--rule); order: -1; }
  .spec-form__table, .spec-form__table tbody, .spec-form__table tr,
  .spec-form__table th, .spec-form__table td { display: block; width: auto; }
  .spec-form__table th { padding-bottom: 6px; border-bottom: 0; }
  .spec-form__table td { padding-top: 0; }
}
`;

export default function KontaktPage() {
  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: graph(breadcrumbs([{ name: "Startseite", path: "/" }, { name: "Kontakt", path: "/kontakt" }])) }} />
      <style>{styles}</style>
      <h1 className="lead">Anfrage zu Kennwerten</h1>
      <Byline author="Redaktion" date={MODIFIED} />

      <div className="body">
        <p>
          Dieses Formular ist für Studiobetreiber, die vor dem Kauf gewerblicher Geräte einen Kennwert prüfen
          oder eine Frage zur Haltbarkeit klären wollen. Nennen Sie das Gerät und die Angabe, um die es geht.
        </p>
        <p>
          Ihre Anfrage geht an Telju Fitness BeNeLux B.V. Wir sind selbst Hersteller und gehören zu den
          Anbietern, die diese Seite vergleicht.
        </p>
      </div>

      <div className="contact-layout">
        <section aria-label="Anfrageformular">
          <ContactForm
            topicLabel="Gerätetyp oder Kennwert"
            topicHint="Zum Beispiel Laufband oder maximales Benutzergewicht."
            note={
              <>
                Ihr Browser schickt die Angaben direkt an unseren Auftragsverarbeiter Formspree. Die Website legt
                keine Kopie an (siehe <a href="/datenschutz">Datenschutzhinweise</a>).
              </>
            }
            okText="Wir haben Ihre Anfrage erhalten und antworten innerhalb von 24 Stunden."
            errorText="Die Anfrage kam nicht an. Bitte rufen Sie uns unter +31 6 18484802 an oder schreiben Sie an info@telju.de."
          />
        </section>

        <aside className="response-sheet" aria-labelledby="antwort">
          <h2 id="antwort">
            <span>Antwort innerhalb von 24 Stunden</span>
          </h2>
          <dl>
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href="tel:+31618484802">+31 6 18484802</a>
              </dd>
            </div>
            <div>
              <dt>Erreichbar</dt>
              <dd>Mo bis Sa, 08:00 bis 19:00 Uhr</dd>
            </div>
            <div>
              <dt>E-Mail</dt>
              <dd>
                <a href="mailto:info@telju.de">info@telju.de</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </article>
  );
}
