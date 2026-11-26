// One-command release check: npm run verify
//
// Runs, in order: production build, `next start` on a free port, internal link
// crawl, maker data check, JSON-LD check, copy overlap with telju.de/blog, and
// Lighthouse (mobile, median of LH_RUNS) on the money page. Prints one PASS or
// FAIL line per check, exits 1 when any check fails, and always stops the server.
//
// Options:
//   --skip-build        reuse the existing .next output
//   --skip-lighthouse   leave out the Lighthouse step (reported as FAIL, so the exit code stays honest)

import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { crawl, ROOT } from "./crawl-links.mjs";
import { checkSchema } from "./check-schema.mjs";
import { checkSimilarity } from "./similarity.mjs";

const MONEY_PAGE = "/profi-fitnessgeraete";
const LH_RUNS = 3;
const LH_MIN = 90;
const LH_CATEGORIES = ["performance", "accessibility", "seo"];
const UNPUBLISHED = "nicht angegeben";

const args = new Set(process.argv.slice(2));
const results = [];
let server = null;

function report(name, ok, summary, details = []) {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}: ${summary}`);
  for (const d of details) console.log(`      - ${d}`);
}

function stopServer() {
  if (!server || server.exitCode !== null) return;
  try {
    process.kill(-server.pid, "SIGTERM"); // whole process group: next start forks workers
  } catch {
    server.kill("SIGTERM");
  }
}
process.on("exit", stopServer);
for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) {
  process.on(sig, () => {
    stopServer();
    process.exit(130);
  });
}

/** Runs a command, collecting its output; resolves with { code, out }. */
function run(cmd, cmdArgs, opts = {}) {
  return new Promise((resolve) => {
    const child = spawn(cmd, cmdArgs, { cwd: ROOT, env: process.env, ...opts });
    let out = "";
    child.stdout?.on("data", (d) => (out += d));
    child.stderr?.on("data", (d) => (out += d));
    child.on("error", (err) => resolve({ code: -1, out: out + String(err) }));
    child.on("close", (code) => resolve({ code, out }));
  });
}

const tail = (text, n = 15) => text.trim().split("\n").slice(-n);

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function startServer() {
  const port = await freePort();
  const nextBin = path.join(ROOT, "node_modules", ".bin", "next");
  server = spawn(nextBin, ["start", "-p", String(port), "-H", "127.0.0.1"], {
    cwd: ROOT,
    detached: true,
    stdio: ["ignore", "pipe", "pipe"],
  });
  let log = "";
  server.stdout.on("data", (d) => (log += d));
  server.stderr.on("data", (d) => (log += d));
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 120; i++) {
    if (server.exitCode !== null) throw new Error(`next start exited early:\n${log}`);
    try {
      const res = await fetch(base + "/");
      if (res.status === 200) return base;
    } catch {
      /* not listening yet */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`next start did not answer on ${base} within 60 s:\n${log}`);
}

// ---------- Maker data ----------

function checkData() {
  const dir = path.join(ROOT, "data", "manufacturers");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "schema.json");
  const failures = [];
  let values = 0;
  let unpublished = 0;
  for (const file of files) {
    let json;
    try {
      json = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    } catch (err) {
      failures.push(`${file}: not valid JSON (${err.message})`);
      continue;
    }
    const fields = json.fields ?? {};
    if (Object.keys(fields).length === 0) failures.push(`${file}: no fields`);
    for (const [key, field] of Object.entries(fields)) {
      values++;
      const v = field?.value;
      const isUnpublished = typeof v === "string" && v.trim().toLowerCase() === UNPUBLISHED;
      if (isUnpublished) unpublished++;
      const hasValue = (typeof v === "string" && v.trim()) || typeof v === "number" || typeof v === "boolean" || (Array.isArray(v) && v.length);
      if (!hasValue) failures.push(`${file} ${key}: empty value`);
      if (typeof field?.checked !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(field.checked) || isNaN(Date.parse(field.checked))) {
        failures.push(`${file} ${key}: no valid "checked" date`);
      } else if (Date.parse(field.checked) > Date.now() + 864e5) {
        failures.push(`${file} ${key}: "checked" ${field.checked} lies in the future`);
      }
      const src = field?.source_url;
      const sources = src === undefined ? [] : Array.isArray(src) ? src : [src];
      if (!sources.every((u) => typeof u === "string" && /^https:\/\/\S+$/.test(u))) {
        failures.push(`${file} ${key}: source_url is not an https URL`);
      }
      // A stated value needs a source. "nicht angegeben" records that the maker publishes nothing, so it has none to cite.
      if (!isUnpublished && sources.length === 0) failures.push(`${file} ${key}: value has no source_url`);
    }
  }
  const summary = `${files.length} maker files, ${values} fields; ${values - unpublished} stated values all need source_url + checked, ${unpublished} "${UNPUBLISHED}" need checked`;
  return { ok: failures.length === 0 && files.length > 0, summary, failures };
}

// ---------- Lighthouse ----------

async function lighthouse(url) {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "lh-verify-"));
  const scores = Object.fromEntries(LH_CATEGORIES.map((c) => [c, []]));
  const audits = new Map();
  for (let i = 1; i <= LH_RUNS; i++) {
    const out = path.join(outDir, `run-${i}.json`);
    const r = await run("npx", [
      "-y",
      "lighthouse@12",
      url,
      `--only-categories=${LH_CATEGORIES.join(",")}`,
      "--form-factor=mobile",
      "--output=json",
      `--output-path=${out}`,
      "--chrome-flags=--headless=new --no-first-run --no-default-browser-check",
      "--quiet",
    ]);
    if (r.code !== 0 || !fs.existsSync(out)) return { error: `run ${i} failed (exit ${r.code}): ${tail(r.out, 6).join(" | ")}` };
    const lhr = JSON.parse(fs.readFileSync(out, "utf8"));
    if (lhr.runtimeError) return { error: `run ${i}: ${lhr.runtimeError.code} ${lhr.runtimeError.message}` };
    for (const c of LH_CATEGORIES) scores[c].push(Math.round((lhr.categories[c]?.score ?? 0) * 100));
    // Keep the failing audits of each run so a FAIL says why.
    for (const c of LH_CATEGORIES) {
      for (const ref of lhr.categories[c].auditRefs) {
        const a = lhr.audits[ref.id];
        if (ref.weight > 0 && a.score !== null && a.score < 0.9) audits.set(ref.id, `${c}: ${a.title} (${a.displayValue ?? a.score})`);
      }
    }
  }
  const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
  return { scores, medians: Object.fromEntries(LH_CATEGORIES.map((c) => [c, median(scores[c])])), audits: [...audits.values()] };
}

// ---------- Chain ----------

async function main() {
  if (args.has("--skip-build")) {
    report("build", fs.existsSync(path.join(ROOT, ".next", "BUILD_ID")), "skipped on request, reusing .next");
  } else {
    const b = await run(path.join(ROOT, "node_modules", ".bin", "next"), ["build"]);
    report("build", b.code === 0, b.code === 0 ? "next build finished" : `next build exited ${b.code}`, b.code === 0 ? [] : tail(b.out));
    if (b.code !== 0) return;
  }

  let base;
  try {
    base = await startServer();
    report("server", true, `next start answering on ${base}`);
  } catch (err) {
    report("server", false, "next start failed", tail(String(err.message)));
    return;
  }

  const links = await crawl({ base });
  report("links", links.ok, links.summary, links.failures);

  const data = checkData();
  report("data", data.ok, data.summary, data.failures);

  const schema = checkSchema(links.pages);
  report("schema", schema.ok, schema.summary, [...schema.failures, ...schema.notes.map((n) => `note: ${n}`)]);

  try {
    const sim = await checkSimilarity(links.pages);
    report("similarity", sim.ok, sim.summary, sim.ok ? sim.selfTest : sim.failures);
  } catch (err) {
    report("similarity", false, `could not load the telju.de/blog corpus: ${err.message}`);
  }

  if (args.has("--skip-lighthouse")) {
    report("lighthouse", false, "skipped on request; the money page scores were not measured");
  } else {
    const lh = await lighthouse(base + MONEY_PAGE);
    if (lh.error) {
      report("lighthouse", false, `could not run: ${lh.error}`);
    } else {
      const ok = LH_CATEGORIES.every((c) => lh.medians[c] >= LH_MIN);
      const text = LH_CATEGORIES.map((c) => `${c} ${lh.medians[c]} [${lh.scores[c].join("/")}]`).join(", ");
      report("lighthouse", ok, `mobile ${MONEY_PAGE}, median of ${LH_RUNS}, min ${LH_MIN}: ${text}`, ok ? [] : lh.audits);
    }
  }
}

try {
  await main();
} catch (err) {
  report("verify", false, `crashed: ${err.stack ?? err}`);
} finally {
  stopServer();
}
const failed = results.filter((ok) => !ok).length;
console.log(failed ? `\n${failed} check(s) failed.` : `\nAll ${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
