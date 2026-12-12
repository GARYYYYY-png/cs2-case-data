// Nightly update: pulls today's case values and this month's history from
// unboxedcases.com, then rebuilds the flat CSV. Node 20+, no dependencies.
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SITE = "https://www.unboxedcases.com";
const UA = "cs2-case-data-nightly (+https://github.com/GARYYYYY-png/cs2-case-data)";

async function getJson(path) {
  const res = await fetch(SITE + path, { headers: { "user-agent": UA, accept: "application/json" } });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

const pretty = (v) => JSON.stringify(v, null, 2) + "\n";
const month = (d) => d.toISOString().slice(0, 7);

// 1. Today's values, one file per day.
const ev = await getJson("/api/public/case-ev");
if (!ev?.asOf || !Array.isArray(ev?.rows)) throw new Error("case-ev: unexpected shape");
await mkdir("data/case-ev", { recursive: true });
await writeFile(join("data/case-ev", `${ev.asOf}.json`), pretty(ev));

// 2. Daily history, one file per month, every month since we started recording
// (corrections on the site reach the old months here too).
await mkdir("data/case-ev-history", { recursive: true });
const now = new Date();
const allMonths = [];
for (let d = new Date(Date.UTC(2026, 7, 1)); d <= now; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) allMonths.push(month(d));
for (const m of allMonths) {
  try {
    const h = await getJson(`/case-economics-history/${m}.json`);
    if (h?.days && Object.keys(h.days).length > 0) await writeFile(join("data/case-ev-history", `${m}.json`), pretty(h));
  } catch (e) {
    console.warn(String(e));
  }
}

// 3. The monthly "State of CS2 cases" report, one file per published month.
try {
  const { months } = await getJson("/api/public/state-of-cs2-cases");
  await mkdir("data/state-of-cs2-cases", { recursive: true });
  for (const m of months ?? []) {
    const { report } = await getJson(`/api/public/state-of-cs2-cases?month=${m}`);
    await writeFile(join("data/state-of-cs2-cases", `${m}.json`), pretty(report));
  }
} catch (e) {
  console.warn(String(e));
}

// 4. Flat CSV of every day and case.
const rows = ["date,case,open_cost_usd,expected_value_usd,return_to_player,chance_of_profit"];
const files = (await readdir("data/case-ev-history")).filter((f) => f.endsWith(".json")).sort();
for (const f of files) {
  const h = JSON.parse(await readFile(join("data/case-ev-history", f), "utf8"));
  for (const day of Object.keys(h.days).sort()) {
    const cases = h.days[day].cases ?? {};
    for (const slug of Object.keys(cases).sort()) {
      const c = cases[slug];
      rows.push([day, slug, c.openCost, c.expectedValue, c.returnToPlayer, c.chanceOfProfit].join(","));
    }
  }
}
await writeFile("data/case-ev-history.csv", rows.join("\n") + "\n");
console.log(`case-ev ${ev.asOf}, ${files.length} history months, ${rows.length - 1} CSV rows`);
