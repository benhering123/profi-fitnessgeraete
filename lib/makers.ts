// Loads data/manufacturers/*.json at build time, checks each file against the
// field contract in schema.json, and derives the short spec values the cards and
// the overview table print. Nothing here invents a value: every derived string
// is read out of a field's own `value`, and a field the maker does not publish
// stays "Nicht angegeben".

import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data", "manufacturers");
const UNPUBLISHED = "nicht angegeben";
const OPERATOR_SLUG = "telju-fitness";
export const REPO_BLOB = "https://github.com/benhering123/profi-fitnessgeraete/blob/main/data/manufacturers";
export const CORRECTION_EMAIL = "info@telju.de";

const FIELD_KEYS = [
  "name",
  "legal_entity",
  "country_of_origin",
  "founded",
  "production_locations",
  "sales_model",
  "dach_office",
  "dach_service",
  "product_lines_selectorised",
  "product_lines_plate_loaded",
  "product_lines_cardio",
  "product_lines_free_weights",
  "max_stack_weight",
  "customisation",
  "frame_warranty",
  "lead_time",
  "planning_turnkey",
  "financing_leasing",
  "price_publication",
  "stark_bei",
  "weniger_geeignet_wenn",
  "best_fit_buyer",
] as const;

export type FieldKey = (typeof FIELD_KEYS)[number];
type Raw = string | number | boolean | string[];

export type Field = {
  value: Raw;
  sources: string[];
  checked: string;
  published: boolean;
};

export type Maker = {
  slug: string;
  isOperator: boolean;
  fields: Record<FieldKey, Field>;
  /** Every distinct source URL of the file, in field order. */
  sources: string[];
  /** Latest `checked` date across the file. */
  checked: string;
};

/** One printed spec value: either a short reading of a sourced field, or the "Nicht angegeben" state. */
export type Spec = { text: string; field: FieldKey; state: "value" | "ja" | "nein" | "teilweise" | "na" | "anfrage" };

function fail(file: string, msg: string): never {
  throw new Error(`data/manufacturers/${file}: ${msg}`);
}

function readField(file: string, key: string, raw: unknown): Field {
  if (!raw || typeof raw !== "object") fail(file, `field "${key}" is missing`);
  const { value, source_url, checked } = raw as Record<string, unknown>;
  const isArr = Array.isArray(value) && value.length > 0 && value.every((v) => typeof v === "string" && v);
  if (!(typeof value === "string" && value) && typeof value !== "number" && typeof value !== "boolean" && !isArr) {
    fail(file, `field "${key}" has no usable value`);
  }
  if (typeof checked !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(checked)) fail(file, `field "${key}" has no ISO checked date`);
  const published = !(typeof value === "string" && value.trim().toLowerCase() === UNPUBLISHED);
  const sources = source_url === undefined ? [] : Array.isArray(source_url) ? source_url : [source_url];
  if (!sources.every((u) => typeof u === "string" && u.startsWith("https://"))) fail(file, `field "${key}" has a non-https source`);
  if (published && sources.length === 0) fail(file, `field "${key}" has a value without a source`);
  return { value: value as Raw, sources: sources as string[], checked, published };
}

function loadMaker(file: string): Maker {
  const json = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), "utf8")) as { slug?: unknown; fields?: Record<string, unknown> };
  const slug = file.replace(/\.json$/, "");
  if (json.slug !== slug) fail(file, `slug "${String(json.slug)}" does not match the file name`);
  if (!json.fields) fail(file, "no fields object");
  const fields = {} as Record<FieldKey, Field>;
  for (const key of FIELD_KEYS) fields[key] = readField(file, key, json.fields[key]);
  const sources = [...new Set(FIELD_KEYS.flatMap((k) => fields[k].sources))];
  const checked = FIELD_KEYS.map((k) => fields[k].checked).sort().at(-1)!;
  return { slug, isOperator: slug === OPERATOR_SLUG, fields, sources, checked };
}

let cache: Maker[] | null = null;

/** All makers: the operator first, then the others in alphabetical order. */
export function getMakers(): Maker[] {
  if (cache) return cache;
  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json") && f !== "schema.json");
  const makers = files.map(loadMaker);
  makers.sort((a, b) =>
    a.isOperator !== b.isOperator ? (a.isOperator ? -1 : 1) : text(a, "name").localeCompare(text(b, "name"), "de"),
  );
  cache = makers;
  return makers;
}

// ---------- Reading values ----------

export function text(m: Maker, key: FieldKey): string {
  const v = m.fields[key].value;
  return Array.isArray(v) ? v.join("; ") : String(v);
}

export function list(m: Maker, key: FieldKey): string[] {
  const v = m.fields[key].value;
  return Array.isArray(v) ? v : [String(v)];
}

const na = (field: FieldKey): Spec => ({ text: "Nicht angegeben", field, state: "na" });

/** Country without the parenthetical or clause that follows it, e.g. "USA (Hauptsitz ...)" -> "USA". */
export function country(m: Maker): string | null {
  const f = m.fields.country_of_origin;
  return f.published ? text(m, "country_of_origin").replace(/\s*[(;].*$/, "") : null;
}

/** Leading four-digit year of the founding field, or null when the field opens with words. */
export function foundedYear(m: Maker): string | null {
  const f = m.fields.founded;
  return f.published ? (/^\d{4}/.exec(text(m, "founded"))?.[0] ?? null) : null;
}

/** Ja / Nein from a field that opens with "Ja" or "Nein". */
function yesNo(m: Maker, key: FieldKey): Spec {
  if (!m.fields[key].published) return na(key);
  const t = text(m, key);
  if (/^Ja\b/.test(t)) return { text: "Ja", field: key, state: "ja" };
  if (/^Nein\b/.test(t)) return { text: "Nein", field: key, state: "nein" };
  return na(key);
}

export function hasCardio(m: Maker): boolean {
  return yesNo(m, "product_lines_cardio").state === "ja";
}

function kg(s: string): number[] {
  return [...s.matchAll(/(\d+(?:,\d+)?)\s*kg/g)].map((x) => Number(x[1].replace(",", ".")));
}

/** Highest weight stack named in the field, in kg. */
function stack(m: Maker): Spec {
  if (!m.fields.max_stack_weight.published) return na("max_stack_weight");
  const nums = kg(text(m, "max_stack_weight"));
  if (nums.length === 0) return na("max_stack_weight");
  return { text: `${Math.max(...nums).toLocaleString("de-DE")} kg`, field: "max_stack_weight", state: "value" };
}

/** Frame warranty in years, "Lebenslang" / "Unbegrenzt", or not published. */
function warranty(m: Maker): Spec {
  const f = m.fields.frame_warranty;
  const t = text(m, "frame_warranty");
  if (!f.published || /^Keine?\b/.test(t)) return na("frame_warranty");
  const first = /lebenslang|unbegrenzt|\d+\s*Jahre/i.exec(t)?.[0];
  if (!first) return na("frame_warranty");
  const label = /^\d/.test(first) ? first.replace(/\s+/, " ") : first[0].toUpperCase() + first.slice(1).toLowerCase();
  return { text: label, field: "frame_warranty", state: "value" };
}

/** Published lead time as a number of days or weeks, or not published. */
function leadTime(m: Maker): Spec {
  const f = m.fields.lead_time;
  const t = text(m, "lead_time");
  if (!f.published || /^Keine?\b/.test(t)) return na("lead_time");
  const span = /\d+\s*(?:Arbeitstage|Tage|Wochen)/.exec(t)?.[0];
  return span ? { text: `Ø ${span}`, field: "lead_time", state: "value" } : na("lead_time");
}

/** Count of named selectorised and plate-loaded lines. */
function lineCount(m: Maker, key: "product_lines_selectorised" | "product_lines_plate_loaded"): Spec {
  return m.fields[key].published ? { text: String(list(m, key).length), field: key, state: "value" } : na(key);
}

/** Published entry price in euro, "Auf Anfrage", or not published for this market. */
export function price(m: Maker): Spec {
  const f = m.fields.price_publication;
  const t = text(m, "price_publication");
  if (!f.published) return na("price_publication");
  const from = /ab\s+([\d.]+)\s*€/.exec(t);
  if (from) return { text: `ab ${from[1]} €`, field: "price_publication", state: "value" };
  if (/nicht angegeben/i.test(t)) return na("price_publication");
  return { text: "Auf Anfrage", field: "price_publication", state: "anfrage" };
}

function plants(m: Maker): Spec {
  if (!m.fields.production_locations.published) return na("production_locations");
  // Keep a one-word parenthetical (the country), drop longer remarks; the card prints the full value.
  const short = list(m, "production_locations").map((loc) =>
    loc.replace(/\s*\(([^)]*)\).*$/, (_, inner: string) => (/\s/.test(inner) ? "" : ` (${inner})`)),
  );
  return { text: short.join(" · "), field: "production_locations", state: "value" };
}

export type Column = { key: string; label: string; unit?: string; read: (m: Maker) => Spec };

/** Overview table columns: the commercial-grade spec angle of this site. */
export const COLUMNS: Column[] = [
  { key: "werk", label: "Werke", read: plants },
  { key: "stapel", label: "Max. Steckgewicht", read: stack },
  { key: "rahmen", label: "Rahmengarantie", read: warranty },
  { key: "steck", label: "Steckgewicht-Linien", unit: "Anzahl", read: (m) => lineCount(m, "product_lines_selectorised") },
  { key: "plate", label: "Plate-Loaded-Linien", unit: "Anzahl", read: (m) => lineCount(m, "product_lines_plate_loaded") },
  { key: "cardio", label: "Cardio", read: (m) => yesNo(m, "product_lines_cardio") },
  { key: "frei", label: "Freihantel", read: (m) => yesNo(m, "product_lines_free_weights") },
  { key: "lieferzeit", label: "Lieferzeit", read: leadTime },
  { key: "preis", label: "Preis", read: price },
];

// ---------- Links ----------

export function isOperatorUrl(url: string): boolean {
  return /^https:\/\/(www\.)?telju\.de(\/|$)/.test(url);
}

/** rel for an outbound link: telju.de stays followed, everything else is nofollow. */
export function relFor(url: string): string {
  return isOperatorUrl(url) ? "noopener" : "nofollow noopener";
}

export function shortUrl(url: string): string {
  return url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export function dataFileUrl(m: Maker): string {
  return `${REPO_BLOB}/${m.slug}.json`;
}

const dmy = new Intl.DateTimeFormat("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" });
const my = new Intl.DateTimeFormat("de-DE", { month: "long", year: "numeric" });

export function fmtDate(iso: string): string {
  return dmy.format(new Date(`${iso}T12:00:00Z`));
}

/** "November 2026" for the latest checked date across all makers. */
export function dataMonth(makers: Maker[]): string {
  return my.format(new Date(`${makers.map((m) => m.checked).sort().at(-1)}T12:00:00Z`));
}
