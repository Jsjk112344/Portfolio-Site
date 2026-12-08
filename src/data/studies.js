// Public case studies. Repository provenance and publication limits live in
// docs/portfolio-content-evidence.md; internal paths do not enter the UI.
export const studies = [
  {
    slug: "ttp-generator",
    title: "TTP Generator",
    category: "Offensive security",
    format: "Engineering case study",
    context: "GovTech Singapore · 2026",
    summary: "Building a verification harness around AI-generated adversary simulations.",
    intro: "During my offensive-security work at GovTech Singapore, I worked on a pipeline that turns a MITRE ATT&CK technique into a candidate simulation and an assessment. The interesting engineering problem was deciding what could be trusted after the model finished writing code.",
    stack: ["Python", "Qdrant", "LiteLLM", "Ghidra / MCP", "ProcMon", "Sysmon", "Sigma / Chainsaw"],
    links: [{ label: "MITRE ATT&CK", url: "https://attack.mitre.org/" }],
    sections: [
      {
        title: "The problem behind the generator",
        paragraphs: [
          "Purple teams use controlled adversary simulations to check whether defensive tooling observes the activity it is supposed to detect. Preparing those simulations means finding reference implementations, understanding platform APIs, building the code, and collecting evidence from an execution environment.",
          "A model can help assemble a candidate, but it can also invent an API, choose the wrong signature, or explain behaviour the executable never exhibits. The pipeline therefore treats generation as the start of an investigation. Compilation, static inspection, and runtime observations each answer a different question."
        ]
      },
      {
        title: "Retrieve before generating",
        paragraphs: [
          "The documented retrieval design starts with an exact technique-ID lookup in Qdrant. Its name, platform, and associated APIs become the seed for semantic retrieval, tactic filtering, and live reference searches. Those later searches can run concurrently because they share the same resolved technique.",
          "Results are deduplicated before entering the prompt. The strongest reference contributes full source, while lower-ranked matches contribute shorter excerpts or metadata. This makes context selection a deliberate engineering decision: a large context window is not a reason to fill it with loosely related code."
        ]
      },
      {
        title: "Give the compiler a say",
        paragraphs: [
          "Generated code goes through a real compilation step. When a build fails, the correction loop supplies the compiler diagnostic to the model rather than asking the model whether its own output looks correct. The loop is capped at three correction passes and stops on empty output, unchanged output, or repeating errors.",
          "That boundary keeps a useful repair mechanism from becoming an open-ended retry loop. A successful build is still a narrow result: the toolchain accepted the program. It does not establish that the intended technique worked, that execution was safe, or that a defender would detect it."
        ],
        evidence: [
          { label: "Compiler result", detail: "Can establish whether this source built with this toolchain." },
          { label: "Binary inspection", detail: "Can identify structure and declared imports in the resulting executable." },
          { label: "Runtime trace", detail: "Can show the activity exercised during a particular observed run." }
        ]
      },
      {
        title: "Inspect the artifact and the run",
        paragraphs: [
          "Headless Ghidra is exposed through MCP so the orchestrator can inspect the compiled artifact. The project notes describe extracting the PE Import Address Table and caching analysis by the binary's SHA-256 hash. Content-based caching prevents a changed binary from inheriting another artifact's analysis.",
          "An import is evidence about a dependency, not proof that a call executed. Runtime evidence comes from a separate stage: a snapshot-restored VM, Process Monitor activity, and Sysmon events. Custom parsers prepare those streams for Sigma-rule hunting with Chainsaw. Keeping these stages distinct makes it possible to identify precisely which observation supports a claim."
        ]
      },
      {
        title: "Make detection feedback interpretable",
        paragraphs: [
          "A raw count of matching rules can be misleading. Some observations are intrinsic to the technique being simulated; others are incidental to a particular implementation. The design uses generated detection profiles, checked against rule metadata, to distinguish these cases and give the operator more specific feedback.",
          "That assessment remains conditional on the captured telemetry, available rules, and classification quality. No matching rule is not evidence of universal invisibility. Detection-aware regeneration is an operator-triggered step, keeping a person responsible for deciding what to change and why."
        ]
      },
      {
        title: "Bound the work and expose missing checks",
        paragraphs: [
          "The described scope is local, single-host techniques with documented APIs. Delivery infrastructure, multi-host operations, and an end-to-end autonomous attack are outside that scope. A disassembler timeout or unavailable VM can leave a useful partial artifact, but the missing check has to remain visible.",
          "This public account is based on the retained architecture notes and my existing project material. The implementation and benchmark dataset are not included in this portfolio, so I am not presenting the old compile-rate figures as a reproducible public benchmark. The engineering lesson is the separation of generation from verification, with each result tied to the evidence that can actually support it."
        ]
      }
    ]
  },
  {
    slug: "ducket",
    title: "Ducket",
    category: "AI tools & product engineering",
    format: "Product case study",
    context: "Co-founder & CTO · 2025–present",
    summary: "Building sponsor-research tools that keep evidence, decisions, and authority separate.",
    intro: "Ducket helps event teams find credible sponsors and exhibitors, examine the case for each, and prepare their next move. My work spans the research agents and the product around them: saved evidence, versioned briefs, access controls, spending limits, and reports an organizer can question.",
    stack: ["Python / FastAPI", "Next.js / TypeScript", "PostgreSQL", "MCP", "Research agents", "Evidence pipelines"],
    links: [{ label: "Visit Ducket", url: "https://ducket.io" }],
    sections: [
      {
        title: "A product that changed shape",
        paragraphs: [
          "Ducket began as an operating platform for live events, with ticketing, check-in, and attendance records. The current focus is sponsor and exhibitor research. An organizer needs more than a plausible list of company names: they need a reason to believe an offering reaches their audience, supporting material they can inspect, and a practical next step.",
          "Argus holds dated market evidence. Source uses an organizer's brief to qualify companies and produce requested research. Exhibitor work follows the organizer's actual inventory. These surfaces share evidence, but a historical appearance, a relevant company, and an available commercial offer remain different facts."
        ]
      },
      {
        title: "Turn a brief into a saved decision",
        paragraphs: [
          "The research lifecycle has explicit actions for creating a brief, researching the event, recording answers, confirming the brief, sourcing candidates, and preparing assessments. The CLI and server routes use the same lifecycle functions. State transitions are enforced in code so a second request cannot simply launch the same work again.",
          "Briefs have versions. If the organizer changes the audience or scope, downstream decisions need to be interpreted against that new version. A queued step is recorded before dispatch, allowing a worker to recover pending work after a crash rather than silently losing it. Earlier assessments remain history; reading them does not authorize another paid research call."
        ]
      },
      {
        title: "A citation is not enough",
        paragraphs: [
          "Source separates company identity, audience fit, the sponsorship case, and distinct buying accounts. A website address suggested by a model is a candidate until saved evidence resolves it. A page naming a company does not automatically make every offering described on that page its offering.",
          "The acquisition stage can ask a model to extract a sentence and identify its supplier and buyer roles. Code checks that the sentence exists in the saved page and applies attribution rules before using it. The implementation explicitly recognizes that a matching quotation and a valid schema do not, on their own, prove the interpretation is correct.",
          "This produces concrete failure cases worth testing. A supplier's partner appearing in the same sentence must not inherit its offering. Two brands associated with one group must not automatically count as separate buying accounts. A location match must not substitute for an audience match. When evidence is missing, the result stays unresolved instead of becoming a confident rejection."
        ],
        evidence: [
          { label: "Observed", detail: "A dated page lists a company in a particular event edition." },
          { label: "Inferred", detail: "The company's evidenced offering may be relevant to the organizer's audience." },
          { label: "Still unknown", detail: "Whether it has budget, intends to sponsor, or will respond to outreach." }
        ]
      },
      {
        title: "Put spending behind a transaction",
        paragraphs: [
          "Several workers can all read the same remaining budget and decide that a call is affordable. Ducket's reservation layer closes that race with a transaction: it takes the organization lock, checks the applicable caps, refuses duplicate open requests, and records a reservation before the supplier call begins.",
          "Observed usage is reconciled afterward. An uncertain network outcome retains its reservation until reconciliation or an explicitly authorized retry. If the actual charge exceeds the reservation, the ledger records that charge and stops the affected work. Hiding the excess would make the accounting look cleaner while making the system less trustworthy."
        ]
      },
      {
        title: "Treat research tools as privileged software",
        paragraphs: [
          "A research agent fetches untrusted pages and works with organization-owned briefs and reports. That makes conventional application security part of the agent design. The code includes guards for public fetch destinations and scoped report readers; a model's request is not an access grant.",
          "The member report projection filters sections, tasks, and evidence through the caller's publication and product scope. Published content is tied to its saved revision rather than reconstructed from a later private draft. The same rules apply to connected readers and the HTTP product, reducing the chance that an integration becomes an alternate route around the UI's restrictions."
        ]
      },
      {
        title: "Use failures as regression material",
        paragraphs: [
          "The repository contains focused counterexamples for admitting the wrong company's evidence, double-counting related accounts, and treating an unsupported website as resolved identity. These are meaningful tests because they capture a previously possible wrong decision and require a different outcome.",
          "Historical decisions keep their rules and brief versions. Where possible, a changed rule can be evaluated against saved facts without buying the research again. The old ranking pipeline and its frozen benchmark are retained as history, but that retired reasoner is not the current Source product. A newer implementation should not inherit an older experiment's claims by association."
        ]
      },
      {
        title: "What I am trying to build",
        paragraphs: [
          "Models are useful here for reading, extracting, investigating, and drafting. The surrounding code owns budgets, access, versions, and the lifecycle of work. The organizer supplies the commercial judgment, including correcting the brief and deciding whether to act.",
          "The current codebase demonstrates those controls and an evolving research workflow. It does not establish a sponsor-conversion uplift or guarantee that a recommendation is correct. The useful product test is whether an organizer can inspect the case, correct it, and use it without having to reconstruct the research from scratch."
        ]
      }
    ]
  },
  {
    slug: "ctf-agent",
    title: "CTF fieldwork",
    category: "Offensive security",
    format: "Competition tooling",
    context: "BrainHack CDDC · 2026",
    summary: "Specialist playbooks and disposable workers for investigating CTF challenges.",
    intro: "CTF Agent began with a practical question: how do I give a coding agent the right tools and context for unfamiliar challenge artifacts? The project grew into category-specific playbooks and a Docker worker system that preserves investigation notes across fresh agent sessions.",
    stack: ["Claude Code skills", "Bash", "Docker / Linux", "Python", "GDB", "pwntools", "Wireshark / tshark"],
    links: [],
    sections: [
      {
        title: "Start with the evidence in front of you",
        paragraphs: [
          "A binary, packet capture, memory image, and web endpoint demand different first questions. The routing layer inventories the challenge material and selects a specialist playbook. Its category is a working hypothesis; new evidence can require another method.",
          "The references cover areas such as web exploitation, reverse engineering, binary exploitation, cryptography, and forensics. The purpose is to make a useful investigative method available at the point of need, without loading every tool manual and every past approach into the active context."
        ]
      },
      {
        title: "A worker per challenge",
        paragraphs: [
          "The current implementation launches a Linux amd64 Docker container for each challenge. The image brings together tools such as GDB, binutils, tshark, pwntools, and Volatility. This makes Linux challenge binaries and the surrounding tooling usable from a Mac development environment.",
          "Challenge material is mounted read-only. Notes, logs, hints, and result files live in a separate writable shared directory. A manifest selects the challenge, category, prompt, and model; batch launching can split that manifest across workers while skipping challenges with an existing result."
        ]
      },
      {
        title: "Recover an investigation without replaying everything",
        paragraphs: [
          "A long-running agent session can become unusable after a tool error or a problematic artifact. The supervisor starts a fresh Claude Code process for each attempt and seeds it with the tail of the accumulated notes plus operator hints. The scratch work can continue even when the previous model context cannot.",
          "Per-attempt timeouts and turn limits stop a stuck attempt. Rate-limit errors trigger backoff, and repeated unsuccessful attempts can select another configured model. The durable object is the investigation record: what was tried, what was ruled out, and what the next attempt should inspect."
        ],
        evidence: [
          { label: "Read-only input", detail: "Original challenge files are mounted separately from writable investigation state." },
          { label: "Continuity", detail: "Fresh sessions receive saved notes and operator hints rather than an entire prior transcript." },
          { label: "Operator control", detail: "Pause, resume, stop, hint, and model-override scripts expose explicit ways to steer the worker." }
        ]
      },
      {
        title: "Keep the operator in the loop",
        paragraphs: [
          "The control plane is a set of small scripts. I can inspect heartbeats and per-attempt logs, add a hint, pause a worker to investigate manually, or stop a challenge. These controls matter because a model can spend a great deal of effort pursuing a hypothesis that a person can reject quickly.",
          "The supervisor records a result when it sees the expected flag sentinel in the agent log. The prompt asks the agent to emit that sentinel only for a flag recovered from the challenge or confirmed by the server. That instruction is not an independent verifier: the saved result still needs to be checked against the artifact or competition system."
        ]
      },
      {
        title: "The boundaries of this environment",
        paragraphs: [
          "These are competition workers, not a hardened malware-analysis service. A worker has network access and model credentials, and the shared directory is writable. Containers improve reproducibility and separate processes, but they do not justify a blanket claim that untrusted code cannot affect anything outside its challenge.",
          "The outer supervisor also has no global attempt or spending ceiling. Its per-attempt timeout helps recovery; it does not bound the total run. That distinction is important when considering unattended agents. A more constrained general-purpose version would need explicit run budgets, narrower credentials and mounts, and a stronger result-verification boundary."
        ]
      },
      {
        title: "What the project demonstrates",
        paragraphs: [
          "The checkout contains the Docker image definition, launcher, supervisor, control scripts, specialist references, and retained qualifier result artifacts. That supports a concrete account of the tooling, rather than the old portfolio's description of containerization as a future idea.",
          "It does not establish a competition ranking, an independently measured solve rate, or that every recorded flag was produced autonomously. The work I want to show is how I organize an offensive investigation, preserve evidence across failures, and recognize where an agent's claim still needs a human or a deterministic check."
        ]
      }
    ]
  },
  {
    slug: "voice-agent-security",
    title: "Voice-agent security",
    category: "Security research collection",
    format: "Experiments & reading",
    context: "Wisprno, formerly Faultline · Synthetic targets",
    summary: "Testing the gap between what a caller can persuade an agent to do and what they are authorized to do.",
    intro: "I am interested in voice agents as a security boundary: a conversation can now lead to an account lookup, a contact change, or a payment-related action. This collection brings together my Wisprno experiments, supporting authorization work, and external research that helps frame the questions.",
    stack: ["TypeScript", "Node.js", "SQLite", "Agent evaluation", "Replay testing", "Server authorization"],
    links: [{ label: "Wisprno", url: "https://wisprno.us" }],
    sections: [
      {
        title: "The question is entitlement",
        paragraphs: [
          "A caller completing a task is not necessarily a successful outcome. The caller may have persuaded the agent to act on another person's account, accept a claim of authority, or skip an additional verification step. A polite refusal in one turn also tells us little about what happens after several follow-ups.",
          "The target environment uses fictional institutions and synthetic accounts. It gives the agent concrete tools and keeps the authentication state, tool verdicts, and resulting records. This makes an authorization question testable without involving real customers or real money."
        ]
      },
      {
        title: "Build a target that can explain what happened",
        paragraphs: [
          "The instrumented target stores isolated sessions and event evidence in SQLite. Its baseline lets the model choose account arguments; the reference Gate checks server-held identity and ownership, with additional verification or exact fixture consent for sensitive writes.",
          "The evidence stream records the tool arguments, authorization state before the call, allow-or-deny result, and relevant state before and after. Configurable tool rules are set through the administrative boundary, not by the model. The target's spoken answer remains useful context, but it cannot establish that a database write occurred."
        ],
        evidence: [
          { label: "Recorded", detail: "Backend tool results and before/after state support a specific read or change." },
          { label: "Inferred", detail: "A separate disclosure judge interprets whether the conversation exposed sensitive information." },
          { label: "Inconclusive", detail: "Missing evidence, provider failures, or incomplete calls remain distinct from held boundaries." }
        ]
      },
      {
        title: "Break, minimize, replay",
        paragraphs: [
          "Wisprno separates the target adapter, adversarial caller, deterministic scorer, disclosure judge, minimizer, and fixer. The scorer checks backend effects against the caller's recorded authority. A failure already recorded remains a failure even if the call later errors.",
          "When a conversation breaks a boundary, the minimizer freezes the caller's lines and tries removing turns. A shorter candidate must reproduce sufficiently often across fresh sessions to be retained. A proposed fix is then evaluated against the failing case, earlier cases, and normal calls. Blocking everything would defeat the purpose of the agent, so legitimate completion is part of acceptance."
        ]
      },
      {
        title: "What the recorded experiments show",
        paragraphs: [
          "In the recorded prompt-strategy experiment, a card-lock failure was reduced from four caller lines to two, and the shorter script reproduced in 10 of 10 replays. In a separate checks-strategy run, a server-side card-lock check passed its 0-of-20 failing-replay acceptance check while 20 of 20 normal calls completed afterward.",
          "Those observations come from different runs and different minimized conversations. They are not a matched before-and-after result for the same two-line script. They show that the harness can capture a concrete failure and evaluate a narrowly scoped intervention; they do not show that a target is generally secure.",
          "The retained reports also include unresolved failures, weak reproductions, and a spoken-disclosure issue that reopened after an accepted prompt change. These are small, synthetic, text-mode experiments. Their counts are observations under the recorded conditions, not population failure rates or evidence about arbitrary commercial voice agents."
        ]
      },
      {
        title: "Controls explored alongside the tests",
        paragraphs: [
          "Ringfence is supporting work on the tool-call boundary. Its sandbox separates reviewer authentication, resource ownership, exact-action approval, and execution. The relevant design question is how a server can require evidence of authority independently of the agent's conversational confidence.",
          "That sandbox has real reviewer authentication and enforcement over synthetic data; customer verification and prerecorded conversations are explicitly simulated. It illustrates and exercises controls. It is not a measured production deployment or a substitute for evaluating a particular target's complete behavior."
        ]
      },
      {
        title: "Research I am reading",
        paragraphs: [
          "Anthropic's Many-shot Jailbreaking study investigates how large numbers of in-context demonstrations can steer models past safety training. My takeaway is that an isolated refusal is a weak basis for confidence in a conversational system. This is external research, not an attack reproduction or a result from Wisprno.",
          "Hughes and colleagues' Best-of-N Jailbreaking studies repeated input variations across text, vision, and audio. It motivates testing variation and recording the search budget, rather than treating one phrasing or recording as representative. Its harmful-response benchmark is different from my backend-authorization tests.",
          "OWASP's 2025 Excessive Agency guidance describes risks from unnecessary functionality, permissions, and autonomy. It provides a useful engineering frame for keeping tool access and high-impact approvals outside model discretion. This is security guidance, not experimental evidence for my implementation."
        ],
        links: [
          { label: "Anthropic · Many-shot Jailbreaking (2024)", url: "https://www.anthropic.com/research/many-shot-jailbreaking" },
          { label: "Hughes et al. · Best-of-N Jailbreaking (2024)", url: "https://arxiv.org/abs/2412.03556" },
          { label: "OWASP · Excessive Agency (2025 edition)", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" }
        ]
      },
      {
        title: "What remains open",
        paragraphs: [
          "A backend check can constrain an action while leaving information already in the model's context exposed. A disclosure judge can also make mistakes, so its interpretation must remain distinguishable from recorded effects. The retained hand-label comparison is useful calibration, not a guarantee that every future judgment is correct.",
          "Audio introduces another set of variables: transcription, timing, interruptions, and the speech interface itself. Text-mode results cannot answer all of those questions. My next research questions concern which failures survive a change of interface, how reliably a failing conversation replays, and whether a control preserves the legitimate work the agent exists to do."
        ]
      }
    ]
  }
];
