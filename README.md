# HumanizerMetrics Pilot Corpus v1

This English test corpus contains 30 original AI-generated source drafts. HumanizerMetrics prepared it for a short-text pilot on rewrite quality and detail retention. The drafts use fictional settings, names and figures.

## What is included

| Dimension | Coverage |
| --- | --- |
| Length | 151–420 words observed within the requested 120–500-word range |
| Target bands | 10 drafts each at 120–219, 220–349, and 350–500 words |
| Genres | 5 each of academic essay, application essay, blog post, discussion-board post, marketing copy, and news article |
| Source models | 10 each from GPT-4.1 Mini, Claude Haiku 4.5, and Gemini 3.1 Flash Lite, via OpenRouter |
| Review anchors | 3 per draft, such as names, figures, dates, or times |

[samples.jsonl](samples.jsonl) stores one source draft per line. Each record includes its stable ID, title, genre, requested and reported model IDs, UTC generation time, exact prompt, draft body, computed word count, three required details, and SHA-256 hash of the draft text.

## How we built it

[plan.mjs](plan.mjs) holds 30 original briefs and the planned model and length assignment. The six writing categories draw on the structure of HumanizerBench’s public sample releases. HumanizerMetrics wrote the prompts and generated new prose through OpenRouter. Fictional scenarios provide concrete details that can be checked for changes during rewriting. [HumanizerBench source snapshot](https://github.com/HumanizerBench/humanizerbench/tree/0efc26c3964bc0803b73e36cb35a51181e201a6a/data/cycles) · [OpenRouter API](https://openrouter.ai/docs/api_reference/overview)

[generate.mjs](generate.mjs) checks length, distinct IDs and hashes, and the presence of required details. The counter treats contractions, hyphenated terms, and numeric values with internal punctuation as single tokens where they match its word pattern. The grader for a future rewrite should also check that the role and context of each detail survive.

Run the local verification with Node.js 22 or later.

```sh
node generate.mjs --check
```

Generation uses `OPENROUTER_API_KEY` supplied at runtime. The published records freeze the observed model responses. Model regeneration can produce different text.

This release covers the source inputs. Humanizer outputs, detector readings, and rewrite quality scores are pending.
