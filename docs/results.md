# Project evidence

## AgentDine

The public [product preview](https://agentdine.tech) supplies the labeled sample kitchen screen used in `public/agentdine.png`. The conversation and the order walkthrough are illustrations. Neither creates a real order.

The two-person project’s December 2026 résumé records 697 passing local backend tests, including PostgreSQL concurrency checks, and a delivery test with 100 signed events and 100 duplicates. These are project test results. The portfolio suite does not rerun the private backend.

## kube-triage

[Published results](https://github.com/Hassnain2003/kube-triage/blob/main/docs/results.md) · November 9, 2026 · commit `21cf659d4ed51175f3a293245c204edfda6b1555` · kind v0.30.0 · gpt-oss-120b.

The 30 records in `src/data/evaluations.json` retain fault, attempt number, prediction, correctness, tool count, tokens, wall time, retries and stop reason from the original evaluation output. Machine identifiers and free-form errors are omitted. The second crash-loop attempt failed schema validation. The other 29 diagnoses matched with evidence. The explorer does not claim to reproduce individual commands.

## OpenAI-compatible LLM gateway

[Benchmark tables](https://github.com/Hassnain2003/openai-llm-gateway#readme) · TinyLlama 1.1B on eight CPU cores · fixed prompts and 64 output tokens.

| Virtual users | Throughput range in requests per second |
| --- | --- |
| 1 | 0.483–0.600 |
| 2 | 0.550–0.600 |
| 4 | 0.933–1.167 |
| 8 | 1.083–1.167 |
| 16 | 1.167–1.383 |

Each bar displays the upper end of its labeled range. A separate overload test recorded 21 HTTP 200 responses and 8,393 HTTP 503 responses, each rejection with Retry-After. Maximum queue depth was four.

## Experience

Delta Plus attributed a 70% reduction in document retrieval time to the rollout. The portfolio preserves that attribution.

## Local release measurements

December 17, 2026, Chrome against the Next.js production server. Modern external homepage scripts totaled 140.2 KiB gzipped. Desktop Lighthouse performance scored 100. Mobile performance scored 94, 100 and 91 in three runs. Accessibility, best practices and SEO scored 100 on each run. These lab results vary with machine load. They are not production field data.
