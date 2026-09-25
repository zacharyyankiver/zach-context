---
title: "ExO Agent Demo and Testing"
date: 2026-09-21
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: ["Zachary Yankiver", "Sukanija Thillainadarasan"]
customers: []
topics: [ExO, experience-generation, agent-testing, guardrails, design-properties, binding, evals, data-privacy]
status: processed
confidence: medium
---

# ExO Agent Demo and Testing

## Executive Summary

Sukanija Thillainadarasan walked Zachary Yankiver through a live demo of the Experience Generation Agent (ExO/"Exo" Agent) in production, followed by a deep dive into her manual and automated test-runner methodology for validating agent quality ahead of beta. The demo showed template recommendation, URL-based and text-based experience generation, bulk design-property updates, and binding, while surfacing multiple known bugs (guardrail false positives, latency, UI real estate constraints, non-reproducible bugs between team members). Sukanija described her process of writing ~100+ test cases (happy/sad/precise/vague/out-of-scope) run 10x each through a Python-based runner hitting the Experience Generation Agent API, and using Claude Code to help build and debug the runner and to interrogate the ExO Agent repo for guardrail logic. The conversation closed with a substantive discussion on data privacy/legal blockers around using customer prompt data to improve agents (Full Story integration, IP concerns, potential summarization/LLM-as-judge workarounds), staffing gaps (no dedicated ML engineer), and Sukanija's plan to convert her test runners into reusable skills, plus a suggestion to raise the model-improvement/customer-data question at the next Agents Guild.

## Key Context

- **Demo environment**: Sukanija switched to production to demo since that's her preferred demo environment. The agent had exhibited unspecified "weird" behavior that morning that wasn't self-resolving.
- **Two parallel workstreams** for beta: (1) adding remaining functionality committed to for beta — description-wise "done end-to-end on paper" but needs quality validation; (2) building automated test coverage ("also automated" checks) alongside manual click-testing to catch front-end crashes that wouldn't surface in Claude Code alone.
- **Testing methodology**: Sukanija manually samples behavior in the UI first, then builds a "test scenario runner" in Claude Code to run test cases at scale — tracking latency, pass/fail rate, and failure reasons ("a whole science ... for every single feature ... or for every single tool").
- **Experience Generation Agent capabilities/tools observed**: template recommendation tool, design-properties tool, binding tool (auto-updates on URL upload), and a "web analyst" tool that visits public URLs, inspects page layout (not content/text — legally restricted from storing customer content), and matches to existing templates.
- **Scope/architecture**:
  - Experience generation must be enabled per-space; not cross-space. Chat context is scoped to a single chat/session — leaving the chat loses context. Agent-level "simple agent storage" for retaining prior chat context is in progress (worked on with "Gormley and his team").
  - Powered by the Agents API; code lives in GitHub under Packages → Exo Agents, which also contains evals, tests, and skill/tool documentation.
  - Sukanija uses GitHub Copilot (scoped explicitly to a named repo, otherwise it "makes up things") and Claude (drop repo in and ask questions) to understand guardrail logic and tool behavior.
- **Two supported inputs today**: URL and free text. Figma link/screenshot input does NOT exist yet — described as "horizon two" (Sukanija corrected Zach's assumption; only URL and text work currently). URL input only works for **publicly accessible domains** since Contentful can't access client-private domains, and legally cannot store the text/component content found — only layout/structure is inspected to find a matching template.
- **Generation flow**: look for template → add fragments/components → bind content → set design properties last ("finishing touch").
- **Known bugs / issues surfaced live**:
  - Guardrails triggering false positives on non-obvious phrasing (e.g., "blog page" or "blog post" incorrectly triggers "cannot help with web scraping" refusal). A developer is actively working on guardrails.
  - When guardrails trigger, the agent gives the same generic refusal regardless of follow-up, doesn't explain why, and doesn't allow the user to learn how to rephrase.
  - Agent sometimes rejects requests instead of asking a clarifying question when it doesn't understand intent — Sukanija is trying to "hammer into the agent" that it should always clarify before assuming or rejecting.
  - No restore/rollback to a specific previous version — only sequential undo. Sukanija wants a "restore version" button similar to vibe-coding tools.
  - Chat/artifact UI takes too much screen real estate; cannot resize most panels except one — flagged as a UI Foundation team constraint ("we basically said this cannot be resized").
  - A design-property change (making buttons "more subtle") worked for a developer named **Elliot** but not for Sukanija under the same conditions — unexplained bug, already filed.
  - Long-running tasks (e.g., web analyst rendering) don't run in the background — opening a new chat kills the in-progress task. Flagged as a bug already filed; team wants to move long tasks to background execution, potentially as a broader platform capability for other agents too.
  - URL-based component detection undercounts actual page components — Sukanija validated this by having Claude take screenshots and run Claude Vision against 5 sample URLs, which was more accurate than the existing detection logic; team needs to revisit the underlying logic.
  - Timeouts occur in API test runs for unclear reasons — logged in Datadog but not surfaced/logged in a way the team can easily diagnose; Sukanija recommends devs get the trace ID from responses to dig deeper into Datadog.
- **Design properties context problem**: The agent is currently "blind to the preview" and only consumes what's in the experience tree/config data. If property values lack good descriptions (e.g., hex codes without semantic labels like "subtle" or "bold"), the agent cannot map vague user language ("make this more subtle") to the right property and will ask the user for the exact value instead. Sukanija hopes Figma integration / design system import will eventually supply this missing semantic context (untested as of this call).
- **Design token/metadata tie-in**: Zach noted the team's planned "design sets/groups" work (rough PRD already shared with Sukanija) will capture name + description fields that could give the agent better semantic hooks (e.g., "subtle group," "heavy group," "soft group") to auto-toggle settings appropriately. Related: metadata/token-value work (getting real token values vs. opaque identifiers) is planned for post-beta.
- **Test case design** (documented in Confluence, not directly viewed in this call):
  - Categories: happy path, sad path (little context), guardrail-should-trigger cases, no-matching-template cases, fully out-of-scope cases (joke, trivia, SQL query), and "dumb user"/toddler-style inputs.
  - Input specificity axis: vague, moderate, precise.
  - Each test case run **10 times** to catch intermittent/nondeterministic failures — over 100 total test cases, took hours to run.
  - Took ~3 days the first time to correctly define pass/fail criteria; agent sometimes hallucinated using the Agents API when actually using a generic Anthropic API key — required starting a new chat (recommended by **Steven**) to fix.
  - Findings write-up included: false positive guardrails (issue), reliability/timeouts (issue, root cause unknown), handling of unsupported experiences (agent hallucinates or falsely claims capability), scoring ambiguity in her own evaluation criteria.
  - Recommendations drafted: fix false-positive guardrails, separately address reliability, better define unsupported-capability behavior, make explicit language-handling decisions.
- **Multilingual behavior discovery**: Sukanija randomly tested prompting the agent in German and Spanish — it replied correctly in-language. Raised as an open question to **Ben** and **Rudolf(h)** about liability/quality guarantees for languages outside French/German/English (the localized set). Direction received: Ben recommended **allowing** foreign-language prompts without investing in guaranteeing quality, and documenting that results aren't guaranteed for non-supported languages.
- **Runner/tooling details**: The Python-based test runner script specifies space ID, agent ID, number of repetitions, and captures latency of first response, tool calls, and pass/fail per run. Sukanija iteratively builds new runners off old ones as features get more complex, re-generating scaffolding through Claude Code each time. Steven ran smaller-scale versions of her test cases independently to help debug.
- **Binding testing deferred**: Sukanija intentionally pushed binding tests later because binding has many more variables than design properties; she hasn't set up binding test templates yet and plans to find a developer to help set up deep/nested binding templates.
- **Observability gaps**: No thumbs up/down feedback mechanism in any ExO agent chat — Sukanija has requested this. Team relies on Sentry (front-end crash logging only) and Datadog (broader logging) but lacks consistent failure logging across the stack.
- **Analytics/Full Story**: Sukanija only heard about Full Story last week (from a Product Collective presentation) and hasn't fully investigated; team is currently "flying blind" on what users actually do with the agent once released, due to data being classified as protected/legal-restricted.
- **Legal/data-privacy discussion (significant portion of call)**:
  - Team cannot currently view customer backend chart/agent data — not just an automation restriction, but a "cannot even look at the data" restriction, per what Sukanija was told (details not fully explained to her).
  - Legal's stated concern (per Zach's understanding): using one customer's prompt/IP data to improve the agent could inadvertently transfer competitive advantage to that customer's competitors (Zach's hypothetical: Nike prompts improve the agent, which then also benefits Adidas).
  - Sukanija's counter-view: she doesn't think there's much IP-driven competitive advantage possible via a shared agent (no per-customer models — "we don't have a cloud model for this client"); the real differentiators are customer-specific analytics and possibly Figma/design assets, not prompt content itself. Actual literal content and logos are IP-protected, but "whatever content is here you ignore" for improvement purposes is a possible framing.
  - Possible workaround ideas floated by Sukanija: generate anonymized chat summaries and discard raw content after; use an LLM-as-judge pattern (used at her prior company) to score pass/fail and only retain the fail reason, not the raw data; gate access to raw data to specific approved personnel (used at prior German companies she worked at).
  - Current beta status: team was told they CAN still view this data during beta; the restriction kicks in at GA. Sukanija's assumption: Experience Generation Agent will likely stay in beta a while specifically to allow this learning period.
  - Zach flagged this "blanket" data-capture-for-agent-improvement assumption (attributed to Steven) as a risk area that needs more rigorous thought before it "bites us in the ass later."
  - Sukanija suggested this become an agenda item for the next **Agents Guild** meeting, given implications extend to all teams building agents on the platform, not just ExO.
- **Platform-level feature requests originating from Sukanija's ExO work**: thumbs up/down feedback, ability to see space authorization counts/list for CMA tokens (raised with **Dinesh** as a platform/foundation issue, not ExO-specific), background task execution for long-running agent operations, resizable UI panels (UI Foundation team).
- **Staffing/skills gap**: No dedicated data science/ML engineer on the team; Sukanija is filling this gap herself, aided by Claude and Steven. She named **Tyler Collins** as someone at Contentful who could likely do this work faster/better, and Zach noted **Ahmed** or **Max** (ML engineers) would also be well suited. Zach noted the team should ideally get an ML engineer in the Denver office, but hiring has been difficult the past couple months.
- **M2 cut criteria**: Sukanija spent ~2 days writing acceptance criteria for every M2 (milestone 2) item to figure out what needs to be included before the cut; plans to rerun her test runners after fixes to demonstrate measurable improvement to her manager, Rudolf, rather than relying on subjective "I don't think it's ready" statements.
- **Team dynamic note**: the ExO dev team has started teaching Sukanija how to write evals and push her evals into their formal eval suite (a PR she wrote was signed off by a developer, surprising her).
- Zach's own agent-building plans: he intends to reuse Sukanija's test-case/runner approach once he starts building on the Agents API for "brand stuff" work, which has taken a backseat while the team focuses on getting ExO beta-ready.

## Customer Signals

- Sukanija reiterated that many customers walk into guardrail false positives because they don't know how to phrase requests (e.g., "blog page"/"blog post" wording), and the generic refusal message gives no guidance on how to rephrase — a recurring source of customer friction pre-beta.
- Realistic customer environments have "a lot of templates and a lot of content," which is the core value proposition of experience generation (assembling faster from existing assets) rather than generating net-new structure from scratch.
- Zach raised skepticism that customers would reliably provide good semantic descriptions (e.g., labeling hex values as "subtle" or "bold") for design properties, which Sukanija agreed with — hence the dependency on Figma/design-system import to auto-populate this context instead of relying on customer effort.

## Requirements

- Agent should clarify with the user rather than reject a request when intent is ambiguous.
- Guardrails need refinement to reduce false positives on legitimate but ambiguously-phrased requests (e.g., "blog page").
- Need a "restore to version" capability in the experience-generation artifact history, not just sequential undo.
- Long-running tasks (e.g., web analyst rendering) should run as background tasks that survive opening a new chat — potentially a platform-level capability, not ExO-specific.
- Need better UI real estate management — resizable panels, and consideration of a pop-out/second-window option for the agent chat so it doesn't compete for space with the experience editor and preview.
- Need thumbs up/down feedback mechanism in agent chats (requested, not yet built).
- Need better failure logging across the stack (Sentry only covers front-end crashes; Datadog has broader but inconsistent coverage); devs need trace IDs surfaced to debug specific failed runs.
- Design properties need rich semantic descriptions (not just opaque hex/token values) for the agent to correctly interpret qualitative requests like "more subtle."
- CMA token/space authorization UX needs improvement — should show which/how many spaces are authorized rather than failing silently (raised with Dinesh as a platform/foundation issue).

## Decisions

- **Foreign-language prompt handling**: Ben recommended the team allow non-supported-language prompts (agent will respond in whatever language it's prompted in) without investing engineering effort to restrict it, but document in-product/in-docs that quality/reliability is not guaranteed outside supported languages (French, German, English — the localized set).
- Design property changes and other "finishing touch" steps happen last in the generation flow, after template selection, fragment/component addition, and content binding.
- Binding testing intentionally deprioritized/sequenced after design-property testing due to higher complexity (more variables).

## Open Questions

- Whether/how Contentful can legally use customer prompt/interaction data to improve the ExO agent globally without violating IP/competitive-advantage concerns — unresolved; Sukanija proposed raising it at the next Agents Guild meeting.
- Whether Full Story can be integrated to get behavioral analytics on ExO agent usage — Sukanija only recently heard about it and hasn't investigated feasibility or legal clearance.
- Whether context/memory retention should be scoped at organization, space, or environment level (raised by Sukanija, unresolved).
- How the "simple agent storage" work with Gormley's team will ultimately retain cross-chat context, and on what timeline.
- Whether Figma integration / design-system import will actually supply the semantic property descriptions the agent needs (untested by Sukanija as of this call).
- Whether/when the team can get a dedicated ML engineer (Denver office) to take over evals/test-runner work from Sukanija.
- Root cause of intermittent API timeouts in test runs — not yet diagnosed.
- Root cause of the Elliot-vs-Sukanija discrepancy in design-property agent behavior (same request, different outcome) — bug filed, not yet resolved.

## Action Items

- **Sukanija (owner)**: Continue quality testing toward the M2 cut — finish acceptance criteria validation, then move to binding test cases (described as "the big beast").
- **Sukanija (owner)**: Find a developer to help set up deep/nested binding templates for binding test cases.
- **Sukanija (owner)**: Convert her test runners into a reusable skill/format (explicitly deprioritized by Zach — "no hurry," not her top priority right now).
- **Sukanija (owner)**: Raise the customer-data-for-agent-improvement legal/privacy question at the next Agents Guild meeting.
- **Sukanija (owner)**: Continue working with the ExO dev team to push her evals into their formal eval suite.
- **Zach (owner)**: Consider platform-level solution (rather than relying solely on Sukanija) for building/maintaining reusable agent test-runner tooling across teams building on the Agents API.
- **Zach (owner)**: Give further thought to the customer-data/model-improvement question before it becomes a larger problem, per his comment about it potentially "biting us in the ass later."
- **Zach (owner)**: Plan to reuse Sukanija's test-case/runner methodology when he begins building agents for the "brand stuff" initiative (currently backseated pending ExO beta readiness).

## Links And Source References

- Raw source transcript: [../../../../Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/ExO Agent demo and testing 2026-09-21 08:03(GMT-6:00).txt](<../../../../Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/ExO Agent demo and testing 2026-09-21 08:03(GMT-6:00).txt>)
- ExO Agent code, evals, and tool/skill docs: GitHub → Packages → Exo Agents (repo referenced verbally, no direct URL given)
- Design sets/groups rough PRD: referenced as already shared with Sukanija by Zach (no link given in transcript)
