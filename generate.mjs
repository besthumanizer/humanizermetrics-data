import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, rename, writeFile } from "node:fs/promises";
import { makePrompt, plan } from "./plan.mjs";

const corpusFile = new URL("./samples.jsonl", import.meta.url);
const temporaryFile = new URL("./samples.jsonl.tmp", import.meta.url);
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const hash = (text) => createHash("sha256").update(text).digest("hex");
const key = process.env.OPENROUTER_API_KEY;

function wordCount(text) {
  return text.match(/[\p{L}\p{N}]+(?:[’'\-.,][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

function matchesAnchor(text, anchor) {
  const escape = anchor.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}])${escape}(?![\\p{L}\\p{N}])`, "iu").test(text);
}

function validateText(input, item) {
  const words = wordCount(input);
  assert(words >= item.band.min && words <= item.band.max, `${words} words, expected ${item.band.min}–${item.band.max}`);
  assert(!/^```|^#|^(here is|here's) (the|an?|your) /i.test(input), "Unexpected wrapper");
  assert(/[.!?][”’"']?$/.test(input), "Draft must end with a complete sentence");
  assert(!/sk-or-v1-/i.test(input), "Unexpected material in draft");
  for (const anchor of item.anchors) assert(matchesAnchor(input, anchor), `Missing detail ${anchor}`);
  return words;
}

function verified(rows, complete) {
  assert(rows.length <= plan.length && (!complete || rows.length === plan.length), "Unexpected sample count");
  assert.equal(new Set(rows.map((row) => row.id)).size, rows.length, "Duplicate sample IDs");
  assert.equal(new Set(rows.map((row) => row.sha256)).size, rows.length, "Duplicate draft");
  for (const row of rows) {
    const item = plan.find(({ id }) => id === row.id);
    assert(item, "Unknown sample ID");
    assert.equal(row.category, item.category);
    assert.equal(row.title, item.title);
    assert.equal(row.modelRequested, item.model);
    assert(row.modelReported === item.model || row.modelReported?.startsWith(`${item.model}-`), "Unexpected response model");
    assert.equal(new Date(row.generatedAt).toISOString(), row.generatedAt);
    assert.deepEqual(row.anchorDetails, item.anchors);
    assert(row.prompt.startsWith(makePrompt(item)));
    assert.equal(row.wordCount, validateText(row.input, item));
    assert.equal(row.sha256, hash(row.input));
  }
}

async function openRouter(item, prompt) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: item.model,
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1800,
      temperature: 0.7,
      reasoning: { effort: "none" },
    }),
    signal: AbortSignal.timeout(50_000),
  });
  if (!response.ok) {
    const error = new Error(`OpenRouter HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const body = await response.json();
  const result = body.choices?.[0];
  assert(result?.finish_reason === "stop" && typeof result?.message?.content === "string", "No complete draft returned");
  const input = result.message.content.trim();
  const words = validateText(input, item);
  const model = body.model;
  assert(model === item.model || model?.startsWith(`${item.model}-`), "Unexpected response model");
  return {
    id: item.id, category: item.category, title: item.title,
    modelRequested: item.model, modelReported: model, generatedAt: new Date().toISOString(),
    anchorDetails: item.anchors, prompt, input, wordCount: words, sha256: hash(input),
  };
}

async function generate(item) {
  const original = makePrompt(item);
  let prompt = original;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      return await openRouter(item, prompt);
    } catch (error) {
      if ([400, 401, 402, 403, 404].includes(error.status) || attempt === 4) throw error;
      if (!error.status && error.name === "AssertionError") {
        prompt = `${original}\nThe prior draft did not pass validation: ${error.message}. Return a new complete draft that satisfies the original requirements.`;
      }
      await delay(900 * attempt);
    }
  }
}

const rows = (await readFile(corpusFile, "utf8").catch((error) => {
  if (error.code !== "ENOENT") throw error;
  return "";
})).trim().split("\n").filter(Boolean).map((line) => JSON.parse(line));
const checking = process.argv.includes("--check");
verified(rows, checking);

if (!checking) {
  assert(key, "Set OPENROUTER_API_KEY to generate drafts.");
  const completed = new Set(rows.map((row) => row.id));
  const pending = plan.filter(({ id }) => !completed.has(id));
  for (let start = 0; start < pending.length; start += 6) {
    const batch = pending.slice(start, start + 6);
    const results = await Promise.allSettled(batch.map(generate));
    for (let index = 0; index < results.length; index++) {
      const result = results[index];
      if (result.status === "fulfilled") {
        rows.push(result.value);
        console.log(`${result.value.id} · ${result.value.wordCount} words`);
      } else {
        console.error(`${batch[index].id} · ${result.reason.message}`);
      }
    }
    rows.sort((first, second) => first.id.localeCompare(second.id));
    verified(rows, false);
    await writeFile(temporaryFile, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
    await rename(temporaryFile, corpusFile);
    if (results.some((result) => result.status === "rejected" && [400, 401, 402, 403, 404].includes(result.reason.status))) break;
  }
  verified(rows, true);
}

const lengths = rows.map((row) => row.wordCount);
console.log(`Verified ${rows.length} drafts, ${Math.min(...lengths)}–${Math.max(...lengths)} words, ${new Set(rows.map((row) => row.modelRequested)).size} source models.`);
