#!/usr/bin/env node
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
const API = "https://useflowapi.com/v1";
const KEY = process.env.FLOWAPI_KEY;
if (!KEY) { console.error("Set FLOWAPI_KEY"); process.exit(1); }
const model = process.argv[2] || "bytedance/seedance-2.5";
const prompt = process.argv[3] || "Slow tracking shot across a sunlit ceramic studio table";
const defaults = JSON.parse(readFileSync(new URL("../models.json", import.meta.url), "utf8"));
const parameters = defaults[model] || { duration: 5 };
const headers = { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };
const quote = await fetch(`${API}/quotes`, { method: "POST", headers, body: JSON.stringify({ model, input: { type: "text", prompt }, parameters }) }).then((r) => r.json());
console.log("Quote:", JSON.stringify(quote));
const created = await fetch(`${API}/generations`, { method: "POST", headers: { ...headers, "Idempotency-Key": randomUUID() }, body: JSON.stringify({ model, input: { type: "text", prompt }, parameters }) }).then((r) => r.json());
console.log("Created:", created.id, created.status);
if (!created.id) process.exit(1);
while (true) {
  const job = await fetch(`${API}/jobs/${created.id}`, { headers }).then((r) => r.json());
  if (["succeeded", "failed", "canceled"].includes(job.status)) { console.log(JSON.stringify(job, null, 2)); break; }
  await new Promise((r) => setTimeout(r, 3000));
}
