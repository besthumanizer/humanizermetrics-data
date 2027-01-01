# HumanizerMetrics · AI humanizer benchmark

## January 2027 results

Ryter Pro ranked first overall at **84.46/100**. Clever AI Humanizer scored **100/100** for meaning. UnAIMyText retained **86 of 90** checked details. GPTZero, Originality.ai, Pangram and ZeroGPT disagreed on **84 of 180 rewrites (46.7%)**. All four classified 27 rewrites as human.

[January report](https://humanizermetrics.com/reports/2027-01/) · [36 matched examples](results-2027-01.csv) · [Source drafts](samples.jsonl) · [Scoring method](https://humanizermetrics.com/methodology/)

| Tool | Returned | AI Detection | Meaning | Facts | Readability | Consistency | Overall |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ryter Pro | 30/30 | 84.35 | 94.17 | 77.78 | 72.50 | 90.69 | 84.46 |
| Clever AI Humanizer | 30/30 | 69.86 | 100.00 | 93.33 | 74.17 | 93.23 | 81.01 |
| SuperHumanizer | 30/30 | 52.45 | 99.17 | 93.33 | 73.33 | 87.94 | 71.79 |
| UnAIMyText | 30/30 | 26.26 | 93.33 | 95.56 | 65.83 | 87.87 | 57.11 |
| HumanizeAI.pro | 30/30 | 22.64 | 95.83 | 93.33 | 72.50 | 93.44 | 56.41 |
| AIHumanize.io | 30/30 | 11.60 | 80.00 | 88.89 | 48.33 | 93.47 | 44.64 |

The [Hugging Face dataset](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark) includes all 180 [trial records](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/trials) and [detector summaries](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/detectors) based on 720 readings. Each January row links to the corresponding ZeroGPT screenshot on HumanizerMetrics. Match drafts by `sample_id`. Each monthly CSV in this repository pairs the first draft from each of six genres across all six tools. Rankings use all 30 drafts per tool.

## How to read the scores

The scores describe one final text per draft. Generation counts varied by tool and detector feedback influenced some selections, so the scores may overstate single-request performance. See [trial coverage and selection](https://humanizermetrics.com/reports/2027-01/#coverage).

January AI Detection is 0.28 × GPTZero Human + 0.28 × Originality.ai Likely Original + 0.28 × Pangram human coverage + 0.16 × ZeroGPT human score. The ZeroGPT human score equals 100 minus its AI percentage. December used equal weights for the first three detectors. Only ZeroGPT’s unqualified “Your Text is Human written” verdict counts as human. Numeric scores use the full percentage regardless of the verdict. Higher scores indicate more human-like readings. They cannot establish authorship. Overall weights are 50% detection, 20% meaning, 15% facts, 10% readability and 5% consistency.

Claude Haiku 4.5 rates meaning by asking whether readers would reach the same conclusion or take the same action. Ratings of 1 through 5 earn 0, 25, 50, 75 and 100 points. A name, number or date affects meaning only when it changes the takeaway. Fact retention checks three specific details per draft. [Meaning rubric](https://humanizermetrics.com/tests/meaning-preservation/#criteria)

To reproduce a monthly table, download the [January JSON](https://humanizermetrics.com/downloads/2027-01/benchmark.json) or [December JSON](https://humanizermetrics.com/downloads/2026-12/benchmark.json) and the [scoring script](https://humanizermetrics.com/downloads/score-v1.mjs). Run `node score-v1.mjs benchmark.json` with Node.js 22 or later.

## December 2026 archive

[December report](https://humanizermetrics.com/reports/2026-12/) · [36 matched examples](results-2026-12.csv) · [Leaderboard](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/leaderboard_2026_12) · [Detector results](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/detectors_2026_12) · [Trials](https://huggingface.co/datasets/besthumanizer/ai-humanizer-benchmark/viewer/trials_2026_12)

The detectors disagreed on 56 of 179 completed rewrites (31.3%). One SuperHumanizer submission returned no text and earned zero for that draft. Pangram changed from 4.1 in December to 4.2 in January, so differences between months may reflect changes in the detector.

| Tool | Returned | AI Detection | Meaning | Facts | Readability | Consistency | Overall |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ryter Pro | 30/30 | 89.22 | 90.83 | 73.33 | 73.33 | 96.39 | 85.93 |
| Clever AI Humanizer | 30/30 | 62.19 | 100.00 | 88.89 | 72.50 | 86.91 | 76.02 |
| SuperHumanizer | 29/30 | 31.00 | 86.67 | 90.00 | 63.33 | 85.71 | 56.95 |
| HumanizeAI.pro | 30/30 | 14.49 | 79.17 | 96.67 | 55.83 | 91.70 | 47.75 |
| UnAIMyText | 30/30 | 1.80 | 93.33 | 97.78 | 67.50 | 99.48 | 45.96 |
| AIHumanize.io | 30/30 | 6.11 | 77.50 | 83.33 | 52.50 | 96.00 | 41.11 |

The Humanizer Bench team operates [HumanizerMetrics](https://humanizermetrics.com/disclosure/).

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

Generation requires an OpenRouter key at runtime. The published records freeze the observed model responses. Model regeneration can produce different text.
