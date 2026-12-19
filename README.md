# HumanizerMetrics · AI humanizer benchmark

Ryter Pro ranked first at **85.93/100** across 30 English drafts. Clever AI Humanizer received **100/100** for meaning. UnAIMyText retained the most checked facts, **88 of 90**.

[December 2026 report](https://humanizermetrics.com/reports/2026-12/) · [Scoring method](https://humanizermetrics.com/methodology/) · [36 matched examples](results-2026-12.csv) · [Source drafts](samples.jsonl)

The [HumanizerMetrics dataset on Hugging Face](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark) covers all 180 scheduled trials across six tools. Compare [verdict counts and average scores by detector](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/detectors) or match the [individual trial records](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/trials) by `sample_id`. The three detectors disagreed on 56 of 179 completed rewrites (31.3%).

## December 2026 results

| Tool | Returned | AI Detection | Meaning | Facts | Readability | Consistency | Overall |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ryter Pro | 30/30 | 89.22 | 90.83 | 73.33 | 73.33 | 96.39 | 85.93 |
| Clever AI Humanizer | 30/30 | 62.19 | 100.00 | 88.89 | 72.50 | 86.91 | 76.02 |
| SuperHumanizer | 29/30 | 31.00 | 86.67 | 90.00 | 63.33 | 85.71 | 56.95 |
| HumanizeAI.pro | 30/30 | 14.49 | 79.17 | 96.67 | 55.83 | 91.70 | 47.75 |
| UnAIMyText | 30/30 | 1.80 | 93.33 | 97.78 | 67.50 | 99.48 | 45.96 |
| AIHumanize.io | 30/30 | 6.11 | 77.50 | 83.33 | 52.50 | 96.00 | 41.11 |

The Humanizer Bench team operates [HumanizerMetrics](https://humanizermetrics.com/disclosure/). Each tool contributes one result per draft. Generation counts varied by tool, so scores describe the final texts and may overstate performance on a single request. All six tools use the same inputs and scoring formula.

AI Detection is the mean of GPTZero Human, Originality Likely Original and Pangram human coverage, all on a 0–100 scale. Higher scores indicate more human-like readings. They cannot establish authorship. Overall weights are 50% detection, 20% meaning, 15% facts, 10% readability and 5% consistency. One SuperHumanizer submission returned no text and earned zero for that draft.

Claude Haiku 4.5 rates meaning by asking whether readers would reach the same conclusion or take the same action. Ratings of 1 through 5 earn 0, 25, 50, 75 and 100 points. A name, number or date affects meaning only when it changes the takeaway. Fact retention checks three specific details per draft. [Meaning rubric](https://humanizermetrics.com/tests/meaning-preservation/#criteria)

The [CSV](results-2026-12.csv) includes the first draft in each of six genres for all six tools. The table above uses all 30 drafts per tool. Follow the evidence links to compare the source, final rewrite and detector screenshots.

To reproduce the table with Node.js 22 or later, download the [release JSON](https://humanizermetrics.com/downloads/2026-12/benchmark.json) and [scoring script](https://humanizermetrics.com/downloads/score-v1.mjs) into the same directory and run `node score-v1.mjs benchmark.json`.

## Pilot Corpus v1

This English test corpus contains 30 original AI-generated source drafts. HumanizerMetrics prepared it for a short-text pilot on rewrite quality and detail retention. The drafts use fictional settings, names and figures.

### What is included

| Dimension | Coverage |
| --- | --- |
| Length | 151–420 words observed within the requested 120–500-word range |
| Target bands | 10 drafts each at 120–219, 220–349, and 350–500 words |
| Genres | 5 each of academic essay, application essay, blog post, discussion-board post, marketing copy, and news article |
| Source models | 10 each from GPT-4.1 Mini, Claude Haiku 4.5, and Gemini 3.1 Flash Lite, via OpenRouter |
| Review anchors | 3 per draft, such as names, figures, dates, or times |

[samples.jsonl](samples.jsonl) stores one source draft per line. Each record includes its stable ID, title, genre, requested and reported model IDs, UTC generation time, exact prompt, draft body, computed word count, three required details, and SHA-256 hash of the draft text.

### How we built it

[plan.mjs](plan.mjs) holds 30 original briefs and the planned model and length assignment. The six writing categories draw on the structure of HumanizerBench’s public sample releases. HumanizerMetrics wrote the prompts and generated new prose through OpenRouter. Fictional scenarios provide concrete details that can be checked for changes during rewriting. [HumanizerBench source snapshot](https://github.com/HumanizerBench/humanizerbench/tree/0efc26c3964bc0803b73e36cb35a51181e201a6a/data/cycles) · [OpenRouter API](https://openrouter.ai/docs/api_reference/overview)

[generate.mjs](generate.mjs) checks length, distinct IDs and hashes, and the presence of required details. The counter treats contractions, hyphenated terms, and numeric values with internal punctuation as single tokens where they match its word pattern. The grader for a future rewrite should also check that the role and context of each detail survive.

Run the local verification with Node.js 22 or later.

```sh
node generate.mjs --check
```

Generation uses `OPENROUTER_API_KEY` supplied at runtime. The published records freeze the observed model responses. Model regeneration can produce different text.
