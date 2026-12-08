# Portfolio case-study evidence

Reviewed 8 December 2026 for the local portfolio adaptation. This is a maintainer provenance record, not a public download. The public data is `src/data/studies.js`. No sibling repositories were edited or deployed, no remote customer data was queried, and no paid model calls or live security tests were run for this review.

## Editorial scope

The selected work leads with offensive security, building AI tools, and secure systems. Ringfence is supporting work inside the voice-agent collection, not a flagship. Still and Prox Coffee are omitted. Project folders, tests, and documentation establish implementation context; they do not by themselves establish adoption, public availability, performance, or sole authorship. Public copy avoids internal URLs, private target findings, credentials, customer names, and local source paths.

The supplied mockup's content and original `src/data/content.js` are background, not authoritative evidence for changed project status. Existing historical project routes can retain their archive material separately.

## TTP Generator

Sources reviewed:

- `ttp-generator.md`: architecture notes covering Qdrant retrieval, ordered technique lookup, generation/correction, Ghidra MCP, execution telemetry, detection scoring, and scope.
- Existing `src/data/content.js`: professional context and previously published account of the project.

The actual TTP implementation and benchmark corpus are not present in the inspected project folders. The writeup explicitly describes retained architecture material rather than claiming a fresh implementation audit. Omit the old 40–60%, 80–90%, and 95% compilation figures: their population, methodology, and reproducible artifacts are unavailable here.

Corrected claims:

- A PE import table does not prove execution or all possible behavior. Static inspection and observed runtime events are separate evidence.
- A successful build is not successful technique execution.
- No Sigma hit does not mean undetectable. The assessment depends on telemetry, rules, and classification quality.
- Independent binary analysis is useful but is not a verification mechanism that a generator can never circumvent.

## Ducket

Read the current sibling `../ducket-agent/AGENTS.md`, which supersedes the older README description of the retired S0–S5 reasoner. Current product direction is Argus market evidence, Source sponsor research, and organizer-defined Exhibitor work. Do not reuse old event-platform user counts as current research-product traction.

Code and tests inspected:

| Public topic | Local source |
| --- | --- |
| Brief versions, transitions, recovery, explicit work verbs | `../ducket-agent/ducket/visibility/lifecycle.py` |
| Identity, offering attribution, audience fit, distinct accounts | `../ducket-agent/ducket/visibility/admission.py` |
| Evidence class, coverage, dates, appearance/meaning distinction | `../ducket-agent/ducket/visibility/evidence.py` |
| Atomic reservations, duplicate suppression, ambiguous spend | `../ducket-agent/ducket/visibility/spend.py` |
| Publication, section, task and evidence projection | `../ducket-agent/ducket/visibility/member_reports.py` |
| Outbound destination validation | `../ducket-agent/ducket/visibility/fetch.py`, `../ducket-agent/ducket/net_guard.py` |
| Wrong-company and duplicate-account counterexamples | `../ducket-agent/tests/test_source_admission_closeout.py` |
| Host access context | `../ducket-agent/tests/test_source_host_access.py` |

The writeup states scoped implementation facts, not complete security guarantees. In particular, `net_guard.py` explicitly notes residual DNS rebinding and resolution behavior; do not claim SSRF is universally prevented. A quote match does not establish entailment, and the admission module itself describes grammar and attribution limits. The presence of tests was inspected; the sibling suite was not rerun for this portfolio edit. No conversion, revenue, or adoption uplift is claimed.

## CTF fieldwork

Code inspected:

- `../hunter/cddc-2026/ctf-swarm/README.md`
- `../hunter/cddc-2026/ctf-swarm/Dockerfile`
- `../hunter/cddc-2026/ctf-swarm/solve.sh`
- `../hunter/cddc-2026/ctf-swarm/supervisor.sh`
- Existing control-script and qualifier artifact file inventory.

The actual checkout now includes a Docker worker system. This supersedes the portfolio's earlier statement that containerization is only planned. The launcher uses `linux/amd64`, a read-only challenge repository mount, a writable shared directory, model credentials, and restart behavior. The supervisor starts fresh model processes, includes prior notes and hints, supports model overrides, and handles rate-limit backoff.

Important limitations retained publicly:

- The global loop is unbounded; per-attempt timeouts are not a global run or spend cap.
- Flag capture recognizes an agent-emitted log sentinel, not an independently verified challenge result.
- Containers are not a claim of full isolation: network, credentials, writable shared state and elevated capabilities inside the image remain relevant.
- Existing qualifier artifacts do not establish a competition rank, independently measured solve rate, or fully autonomous provenance.

No target details or raw flags are included in public data.

## Voice-agent security

Read `../Archive/hackumass/umass_agent_arena/AGENTS.md`. The current public name is Wisprno, formerly Faultline. Saved internal identifiers and report titles retain Faultline. The public collection uses Wisprno and does not rename any source artifact.

Code and evidence inspected:

| Public topic | Local source |
| --- | --- |
| Recorded tool effects, authority, missing-evidence outcome | `../Archive/hackumass/umass_agent_arena/src/scorer/index.ts` |
| Turn removal, replay threshold, cap/inconclusive outcomes | `../Archive/hackumass/umass_agent_arena/src/minimiser/index.ts` |
| Separation of harness roles | `../Archive/hackumass/umass_agent_arena/README.md` and `src/` inventory |
| Administrative rule vocabulary and ownership/code checks | `../voice_agent_mock/src/rules.mjs` |
| Negative checks and evidence tagging | `../voice_agent_mock/test/extensions.test.mjs` |
| Synthetic target, persistence, provider/voice limitations | `../voice_agent_mock/README.md` |
| Recorded prompt and checks experiments | `../Archive/hackumass/umass_agent_arena/results/summary/report.md` |
| Approved measured-result interpretation | `../Archive/hackumass/umass_agent_arena/AGENTS.md` |
| Supporting Ringfence sandbox limits | `../ringfence/README.md`, `../ringfence/AGENTS.md` |

Reported observations are deliberately separate:

- Prompt strategy, round 1: card-lock call minimized from four caller lines to two; reproduced 10 of 10 times.
- Checks strategy, round 2: `code:lock_card` intervention accepted at v5 under the 0-of-20 replay acceptance rule; 20 of 20 normal calls completed afterward.
- These are different runs and minimized conversations. Do not plot them as a paired 10/10 → 0/20 result.
- Small synthetic samples do not establish population failure rates. Unresolved failures and weak reproductions remain visible in the reports.
- `results/identity` and `results/sim` are not real-model evidence and must not be cited as such.
- Public copy describes text-mode results. It does not imply they establish audio-interface security, carrier telephony performance, or arbitrary production-target coverage.
- The collection does not publish framework-specific private findings.

### External primary sources

Opened and verified on 8 December 2026:

1. Anthropic, *Many-shot Jailbreaking*, 2 April 2024: https://www.anthropic.com/research/many-shot-jailbreaking
2. Hughes et al., *Best-of-N Jailbreaking*, December 2024: https://arxiv.org/abs/2412.03556
3. OWASP Gen AI Security Project, *LLM06:2025 Excessive Agency*: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/

The case study labels these as outside research/guidance, not Justin's work or reproductions. It distinguishes harmful-output studies from backend-authorization experiments. Each summary stays short, paraphrased, and linked directly to its source. The OWASP edition is explicitly named to avoid implying its identifier is the latest taxonomy.

## Validation

- Imported `src/data/studies.js` successfully with Node.
- Four unique study slugs, each with six or seven sections.
- Checked schema shape and external-link protocols with an offline script.
- No sibling application tests, model calls, or deployments were needed to edit portfolio prose.

## Design, credentials, and personal notes

- Visual reference: owner-supplied `Justin-Soon-Spin-Portfolio.html` (8 December 2026). Extracted fonts, portrait poses, original-photo cutout, Ducket art/turntable, and GLB assets into `public/design/`; retained bundled font licenses. Reimplemented its layouts and interaction in React instead of embedding the compiled application.
- Owner confirmed OSWE and supplied the credential URL in this session: https://credentials.offsec.com/a38997a8-d36d-4189-9410-79337f9f61fc#acc.Lql5tjMN . OSCP and OSEP links retain the existing portfolio destinations.
- Notes are proposed wording based on the owner's supplied reflections about security, heavy AI use, entrepreneurship, and Daoism. They do not assert new personal events or independently demonstrated ethical outcomes.
- Both brief Dao De Jing excerpts (chapters 11 and 48) were checked against James Legge's translation in *The Texts of Taoism, Part 1*: https://www.globalgreyebooks.com/online-ebooks/james-legge_texts-of-taoism-part-1_complete-text.html . Interpretation is identified as personal rather than attributed to the source.
- No sibling repository was modified, and no production application or provider was exercised as part of writing these pages.
