# Nubart TRANSLATE AI discovery completion

Status: **Incomplete**. The requested 60 usable AI runs were not all available. No shortlist or vendor claims were verified.

## Coverage matrix

| Exact query | ChatGPT | Gemini | Perplexity | Copilot | Claude |
|---|---:|---:|---:|---:|---:|
| Q1: real-time AI translation tools for events | 2/2 | 2/2 | 2/2 | 0/2 | 2/2 |
| Q2: best instant AI translation tool for live events | 2/2 | 2/2 | 0/2 | 1/2 | 2/2 |
| Q3: AI simultaneous interpretation for conferences without interpreters | 2/2 | 2/2 | 0/2 | 0/2 | 2/2 |
| Q4: KI Simultanübersetzung für Veranstaltungen | 2/2 | 2/2 | 0/2 | 1/2 | 2/2 |
| Q5: traducción simultánea con IA para eventos | 2/2 | 2/2 | 0/2 | 1/2 | 2/2 |
| Q6: traduzione simultanea IA per conferenze | 2/2 | 2/2 | 0/2 | 1/2 | 2/2 |

**Total: 42/60 usable runs.**

| Platform | Usable runs | Mode used / required |
|---|---:|---|
| ChatGPT | 12/12 | Logged out |
| Gemini | 12/12 | Logged out |
| Perplexity | 2/12 | Logged out; only Q1 pair passed audit |
| Copilot | 4/12 | Signed in, Temporary Chat |
| Claude | 12/12 | Signed in, Incognito chat |

Signed-in Copilot and Claude were intentional exceptions to the brief's logged-out method. Google/Bing discovery data remains in the selection draft and no new search queries were run.

## Reused and newly captured runs

### Q1: real-time AI translation tools for events
- ChatGPT: 2/2; reused pilot-chatgpt-1, pilot-chatgpt-2.
- Gemini: 2/2; reused pilot-gemini-1, pilot-gemini-2.
- Perplexity: 2/2; reused pilot-perplexity-1, pilot-perplexity-2.
- Copilot: 0/2; no usable response.
- Claude: 2/2; new q1-claude-1, q1-claude-2.

### Q2: best instant AI translation tool for live events
- ChatGPT: 2/2; reused q2-chatgpt-1, q2-chatgpt-2.
- Gemini: 2/2; reused q2-gemini-1, q2-gemini-2.
- Perplexity: 0/2; no usable response.
- Copilot: 1/2; reused q2-copilot-1.
- Claude: 2/2; reused q2-claude-1; new q2-claude-2.

### Q3: AI simultaneous interpretation for conferences without interpreters
- ChatGPT: 2/2; new q3-en-chatgpt-1, q3-en-chatgpt-2.
- Gemini: 2/2; new q3-en-gemini-1, q3-en-gemini-2.
- Perplexity: 0/2; no usable response.
- Copilot: 0/2; no usable response.
- Claude: 2/2; new q3-en-claude-1, q3-en-claude-2.

### Q4: KI Simultanübersetzung für Veranstaltungen
- ChatGPT: 2/2; reused q3-chatgpt-1; new q4-de-chatgpt-2.
- Gemini: 2/2; reused q3-gemini-1; new q3-gemini-2.
- Perplexity: 0/2; no usable response.
- Copilot: 1/2; reused q3-copilot-1.
- Claude: 2/2; reused q3-claude-1; new q3-claude-2.

### Q5: traducción simultánea con IA para eventos
- ChatGPT: 2/2; reused q4-chatgpt-1; new q4-chatgpt-2.
- Gemini: 2/2; reused q4-gemini-1; new q4-gemini-2.
- Perplexity: 0/2; no usable response.
- Copilot: 1/2; reused q4-copilot-1.
- Claude: 2/2; reused q4-claude-1; new q4-claude-2.

### Q6: traduzione simultanea IA per conferenze
- ChatGPT: 2/2; reused q5-chatgpt-1; new q5-chatgpt-2.
- Gemini: 2/2; reused q5-gemini-1; new q5-gemini-2.
- Perplexity: 0/2; no usable response.
- Copilot: 1/2; reused q5-copilot-1.
- Claude: 2/2; reused q5-claude-1; new q5-claude-2.

## No-tool responses

- Q4 German: `q3-chatgpt-1` (ChatGPT) completed with no named tools.
- Q4 German: `q3-gemini-1` (Gemini) completed with no named tools.
Both count as usable runs with zero tools; no clarification was answered.

## Unsuccessful attempts and unresolved gaps

- **Copilot: 8 slots unresolved.** Q1 (2/2 missing), Q3 English (2/2 missing), and run 2 for Q2, Q4 German, Q5 Spanish, and Q6 Italian (1 each). Prior Q1 pilot rows were excluded because `pilot-2026-12-04-signed-in.txt` is missing. A security verification check blocked the Q4 German attempt on Dec 5 and a Q1 attempt on Dec 6 before any response was accepted. After the user asked to retry, the check remained and the Q1 prompt still was not accepted; no CAPTCHA was solved or bypassed.
- **Perplexity: 10 slots unresolved.** Only the logged-out Q1 pair is reusable. Prior Q2-Q6 rows were signed in and therefore off-protocol; the logged-out site showed a Cloudflare security verification page. No bypass was attempted.
- **Claude Q1:** two prior pilot rows referenced the missing signed-in pilot capture and were excluded; replacements `q1-claude-1` and `q1-claude-2` completed in Incognito and count once each.
- No other platforms or queries were substituted. A completed first response was counted even when it named no tools.

## Audit notes

- A run was counted once only when its exact query and required mode were documented, its capture file existed, and that capture contained its run ID.
- New successful responses are captured in `research/captures/ai-discovery-2026-12-05.txt`; earlier valid runs remain in their original capture files.
- Selection-draft counts deduplicate each normalized tool once per valid answer. Logged-out AI, signed-in Temporary/Incognito AI, and the existing Google/Bing listings are separate columns.
- Vendor eligibility, European availability, official evidence, and final selection remain unverified.
