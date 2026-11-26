"use client";

import { useState } from "react";

// Target for this site's enquiries. The orchestrator fills in the real
// Formspree form ID here; until then submissions fail with the error state.
const ENDPOINT = "https://formspree.io/f/PENDING";

// Domain in Unicode form, so the inbox shows which site the lead came from.
const MAIL_SUBJECT = "Neue Anfrage: profi-fitnessgeräte.de";

type Field = {
  name: string;
  label: string;
  kind: "text" | "email" | "tel" | "area";
  required: boolean;
  autoComplete?: string;
  hint?: string;
};

type Props = {
  topicLabel: string;
  topicHint: string;
  note: React.ReactNode;
  okText: string;
  errorText: string;
};

type Phase = { name: "ready" } | { name: "busy" } | { name: "ok" } | { name: "error"; code: string };

export function ContactForm({ topicLabel, topicHint, note, okText, errorText }: Props) {
  const [phase, setPhase] = useState<Phase>({ name: "ready" });

  const fields: Field[] = [
    { name: "name", label: "Name", kind: "text", required: true, autoComplete: "name" },
    { name: "firma", label: "Unternehmen", kind: "text", required: false, autoComplete: "organization" },
    { name: "email", label: "E-Mail", kind: "email", required: true, autoComplete: "email" },
    { name: "telefon", label: "Telefon", kind: "tel", required: true, autoComplete: "tel" },
    { name: "geraet_kennwert", label: topicLabel, kind: "text", required: false, hint: topicHint },
    { name: "nachricht", label: "Nachricht", kind: "area", required: true },
  ];

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body: Record<string, string> = {};
    new FormData(form).forEach((value, key) => {
      body[key] = String(value);
    });
    setPhase({ name: "busy" });

    // No copy of the enquiry is kept client-side; it goes to Formspree only.
    fetch(ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((res) => {
        if (res.ok) {
          form.reset();
          setPhase({ name: "ok" });
        } else {
          setPhase({ name: "error", code: `HTTP ${res.status}` });
        }
      })
      .catch(() => setPhase({ name: "error", code: "Netzwerk" }));
  }

  if (phase.name === "ok") {
    return (
      <div className="form-result form-result--ok" role="status">
        <span className="form-result__key">Status</span>
        <p>{okText}</p>
      </div>
    );
  }

  return (
    <form className="spec-form" onSubmit={submit}>
      <input type="hidden" name="_subject" value={MAIL_SUBJECT} />
      <table className="spec-form__table">
        <tbody>
          {fields.map((f) => {
            const id = `f-${f.name}`;
            const hintId = f.hint ? `${id}-hint` : undefined;
            return (
              <tr key={f.name}>
                <th scope="row">
                  <label htmlFor={id}>{f.label}</label>
                  <span className="spec-form__req">{f.required ? "Pflicht" : "optional"}</span>
                </th>
                <td>
                  {f.kind === "area" ? (
                    <textarea id={id} name={f.name} rows={5} required={f.required} />
                  ) : (
                    <input
                      id={id}
                      name={f.name}
                      type={f.kind}
                      required={f.required}
                      autoComplete={f.autoComplete}
                      aria-describedby={hintId}
                    />
                  )}
                  {f.hint && (
                    <span id={hintId} className="spec-form__hint">
                      {f.hint}
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <p className="spec-form__note">{note}</p>

      {phase.name === "error" && (
        <div className="form-result form-result--error" role="alert">
          <span className="form-result__key">Fehler ({phase.code})</span>
          <p>{errorText}</p>
        </div>
      )}

      <button className="spec-form__submit" type="submit" disabled={phase.name === "busy"}>
        {phase.name === "busy" ? "Übertragung läuft" : "Anfrage abschicken"}
      </button>
    </form>
  );
}
