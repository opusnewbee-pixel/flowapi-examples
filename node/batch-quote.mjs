#!/usr/bin/env node
/**
 * Compare live flat-rate generation costs across all FlowAPI image or video models.
 *
 * Usage:
 *   node node/batch-quote.mjs video 5     # Compare all video models for a 5s clip
 *   node node/batch-quote.mjs image 4     # Compare all image models for 4 images
 *
 * Works with zero API key against the public catalog (`GET /v1/models`).
 * When FLOWAPI_KEY is set, pass `--live-quotes` to also cross-check via `POST /v1/quotes` ($0).
 */

const API = "https://useflowapi.com/v1";
const type = process.argv[2] === "image" ? "image" : "video";
const units = Math.max(1, Number(process.argv[3] || (type === "video" ? 5 : 1)));
const useLiveQuotes = process.argv.includes("--live-quotes");
const KEY = process.env.FLOWAPI_KEY;

const res = await fetch(`${API}/models`, {
  headers: { Accept: "application/json", "User-Agent": "flowapi-examples/1.0" },
});
if (!res.ok) {
  console.error(`GET /v1/models failed: ${res.status}`);
  process.exit(1);
}
const { data: models } = await res.json();

const rows = [];
for (const m of models.filter((x) => x.type === type)) {
  for (const p of m.prices) {
    const fixedDur = typeof p.match?.duration === "number" ? p.match.duration : null;
    const effectiveUnits = type === "video" && fixedDur ? fixedDur : units;
    let total = Number(p.amount) * effectiveUnits;
    let source = "catalog";

    if (useLiveQuotes && KEY) {
      const parameters = { ...(m.defaults || {}) };
      for (const [k, v] of Object.entries(p.match || {})) {
        parameters[k] = Array.isArray(v) ? v[0] : v;
      }
      if (type === "video") parameters.duration = effectiveUnits;
      else parameters.n = effectiveUnits;

      const qRes = await fetch(`${API}/quotes`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ model: m.id, parameters }),
      });
      if (qRes.ok) {
        const q = await qRes.json();
        if (q?.amount) {
          total = Number(q.amount);
          source = "POST /v1/quotes";
        }
      }
    }

    rows.push({
      model: m.id,
      spec: p.spec,
      rate: `$${p.amount}/${p.unit === "second" ? "s" : "img"}`,
      units: type === "video" ? `${effectiveUnits}s${fixedDur ? " (fixed)" : ""}` : `${effectiveUnits} img`,
      total,
      totalFmt: `$${total.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}`,
      source,
    });
  }
}

rows.sort((a, b) => a.total - b.total);

console.log(
  `\nFlowAPI ${type.toUpperCase()} cost comparison (${rows.length} specs, requested ${units} ${type === "video" ? "seconds" : "images"}):\n`
);
console.table(
  rows.map(({ model, spec, rate, units: u, totalFmt, source }) => ({
    Model: model,
    Spec: spec,
    Rate: rate,
    Units: u,
    Total: totalFmt,
    Source: source,
  }))
);
