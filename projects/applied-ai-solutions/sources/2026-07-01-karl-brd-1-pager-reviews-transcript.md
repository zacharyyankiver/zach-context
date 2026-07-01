---
title: "Karl BRD 1-Pager Reviews — Raw Transcript"
date: 2026-07-01
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Karl Rumelhart", "Andrew Westgard", "Denise Stokowski", "Alex Wood"]
customers: []
topics: ["brand-audit", "brand-voice", "figma-integration", "brd", "prioritization", "context-platform"]
status: raw
confidence: low
---

# Karl BRD 1-Pager Reviews — Raw Transcript

Source file: `Meeting Notes Context/Operations/Karl BRD 1-Pager Reviews.txt`

Lightly condensed Zoom transcript (~62 min). Small talk and crosstalk trimmed. See summary for distilled content.
Attendees: Karl Rumelhart, Zach, Andrew Westgard, Denise Stokowski, Alex Wood. Ben was out.

---

14:02 — Zach kicks off; one-pagers shared in advance via Jill. Karl read them ~20 min prior. Agreed to go conversational rather than a formal walkthrough. Karl asks to start with Brand Guidelines.

14:03 — Zach's TLDR: as ICP/marketing teams scale AI tooling to produce and publish content across channels, need tooling to capture brand guidelines, feed that context back to AI so it makes the right decisions, and give visibility/control (proactive or reactive) over what AI is doing.

14:04 — Karl likes the one-pager format. Jokes about how long the "brand guy project" has been dormant. First question: brand isn't a single thing — could be multiple brands, multiple markets/languages with different guidelines. How do we think about that vs. starting with the simple single-brand case?

14:05 — Zach: known challenge — brand lives in PDFs, Figma, people's heads. Need to be opinionated about how to structure/govern that context; more discovery needed before the BRD to decide on structure. Two roles to play: (1) proactive — capture context as customers integrate DAM/Figma/other tooling; (2) reactive — flag when content/visual work drifts from guidelines as it's being edited.

14:07 — Karl: agrees structuring is important, comes back to it. Raises scope question: written-content brand guidelines vs. visual/image guidelines vs. logo guidelines vs. design-system-level guidelines (Figma-adjacent). Are we taking all of that on or a slice? Also: do these different guideline types move in sync, or can voice differ (e.g., US vs. Canada) independently from visual/logo rules?

14:09 — Alex Wood jokes Karl just expanded scope to include "voice" (spoken). Alex: brand varies and often isn't written down; being explicit about what's modeled is a differentiator. Priority should be things Contentful can help vary directly inside the system first — text creation / tone-of-voice — before broader things like images.

14:10 — Karl asks what "experience" guidelines means. Alex: e.g. rules about color-palette combinations not codified in templates — worth exploring. Denise: agrees design has a "plethora" of these combination rules that AI can likely infer rather than needing exhaustive manual codification (color is a good example).

14:11 — Zach: another example — campaign-specific brand guidance (e.g., 4th of July promo visuals/products) that applies only for a moment in time. Karl: important point — for any given piece of content/scenario, it's not obvious which guidelines apply.

14:11 — Karl proposes narrowing to tone-of-voice as the concrete starting example: how do you capture voice as context (written doc, PDF, examples) AND where does it apply? Zach: leverage existing platform primitives — releases, personalization, content model/content types — to define where/how guidance applies; structured content is an advantage here.

14:13 — Karl: context = (1) the guideline artifact itself, (2) the relationship of content to that guideline ("supposed to align to X"), (3) the assessment of whether it does. That's a "full" notion of context. Alex agrees; notes governance (where does which brand context apply) is a strong fit given releases/content types.

14:14 — Alex challenges the "why": vision is to scale marketing, but you can't scale human review linearly with headcount — need learning/trust. Question: should the brand/content-ops governance live inside the content-ops agent, or should this be its own standalone agent with its own governance boundary and a trust/scoring model (start by reviewing everything, over time only review the flagged subset)? Asks Zach's and Karl's ("Carla"?) view.

14:16 — Zach: sees it as a standalone agent + standalone dashboard/app surface — flagged content in priority order, human-in-the-loop review, feeding a continuous-learning pipeline so future flags get caught more proactively. Confirms it should suggest changes, not just flag (e.g., blog title tone mismatch → alternative suggestions). More usage → stricter/more tailored guardrails over time via Q&A-derived context.

14:17 — Karl: separates two distinct capabilities — (1) managing what the brand voice *is* (and applying/scoring/improving a piece of content against it), and (2) managing *what content should be associated with* which brand voice. Suggests narrowing scope to voice-only lets the team put real thought into (2) — likely to be the harder, more valuable part.

14:18 — Zach: this maps to his earlier reactive-vs-proactive framing. Karl agrees that's the "reactive" side, useful reframe.

14:18 — Denise: shares analogy — Ditto Words (content design system company, presented at a past Figma event) does similar things for UX copy: audits content against voice, and even scrapes GitHub/product surfaces to draft a content design system. Zach shared the Config YouTube link. Contentful's advantage: brand/voice context is largely already captured in existing content + content model — a "leg up" vs. building a scraper from scratch. Possible partnership angle (e.g., via Adam) instead of building in-house.

14:21 — Karl: no NIH bias — happy to look at existing tools. Steps back to frame open questions: (1) what is "a brand voice" — single doc, multiple examples, a descriptor, variations? (2) how do you help generate/derive it (e.g., "give me your 4 best blogs")? (3) how does it connect to content — what content is/should be in what voice, and how is that applied/assessed (pass/fail, suggestions)?

14:22 — Karl's thought experiment: brand could be assessed "at the last minute" before publish, but why wait — if you're managing what voice something *should* be in, you can assess/remember that at any time. Zach: counter — Contentful's Right to Win is being the publishing stage-gate before distribution, so a final pre-publish brand check is still a strong differentiator, on top of earlier/continuous checks.

14:23 — Karl agrees but reframes: at that final gate you're checking a "validated" flag set earlier, not necessarily re-running an agent live. Alex: customers doing external creation (e.g., via Claude) keep brand context in scattered docs/skills — opportunity for a "brand MCP" that provides structured context to those external flows. Contentful's advantage: lots of existing content to infer/document brand from, confirm with the customer ("looks like you actually use a different tone in this channel — agree?"), and eventually offer this to external tools (e.g., review a Google Doc for brand alignment) to get further upstream in the creation process.

14:25 — Zach: long-term yes; short-term, achievable via meta-prompting / a brand-alignment skill offered to external creation flows even before deep MCP integration.

14:25 — Karl: excited — sees this as a template for a broader pattern: content has structured "truths" that AI should track (brand alignment, product claims/legal claims, customer references, whether content has been reviewed / needs re-review after edits). Asks if that holds together. Zach: yes, and it strongly overlaps with a parallel regulatory/compliance BRD in flight — Karl agrees they should model context similarly across both and could develop shared context models.

14:28 — Zach flags: compliance/regulatory carries more risk, so that governance needs higher confidence than brand. Time check — ~halfway, Zach wants to move to Figma.

14:28-14:30 — Zach confirms scope proposal for the Brand BRD: narrow to tone-of-voice specifically (Contentful's current bread-and-butter), explicitly deferring visual/design-system/brand-compliance-integration scope. Karl: my instinct too, but validate it's a viable product on its own; if yes, ship narrow and learn; if the narrow slice isn't viable, must go broader. Prefers "deeper in one than lightweight across a bunch." Zach agrees, commits to due-diligence check that tone-of-voice-only is sufficient, notes it should still handle multiple tones/regions/markets/brands properly if in scope. Karl: this would be a strong USP and sets up future problems (e.g. compliance) to be solved similarly.

14:30 — Karl: great discussion, excited about this one. Transition to Figma.

14:31 — Denise introduces Figma integration one-pager (has also written a fuller PRD previously; one-pager reconfirms the value hypothesis with fresh evidence). Two core things customers manage in Figma today: design system / brand rules, and the general design/build workflow (Figma is to visual design what Google Docs is to written content). Goal of the integration: let structures created in Figma flow more seamlessly into Contentful.

14:33-14:35 — Denise references a Product Insights Agent (built by Alex's team) surfacing multiple customers already trying to build Figma→Contentful pipelines themselves, across all segments (enterprise down to commercial/SMB) — biggest value still concentrated in enterprise (mature design systems, many brands/pages/experiences, Figma as exploratory canvas). Follow-up: talk to customers who've built this internally.

14:35-14:37 — Alex asks whether the signal is about "Figma-to-code" (smaller customers) vs. "Figma-into-our-system" (larger customers) — a distinction that mattered a lot ~1 year ago. Denise: insights + linked research skew toward the latter (structure into Contentful), which is squarely Contentful's lane; Figma itself is heavily investing in Figma-to-code (Code Connect, and a new "code layer" in the canvas launching in beta this month — Denise and Deb both applied for early access).

14:37-14:39 — Alex proposes three distinct designer workflows: (1) atomic components — composing atomic Figma components and wanting Contentful to recreate them without going through a developer; (2) templates/page layouts — assembling higher-order structures (e.g., new landing page layout) and wanting that structure to carry across; (3) structure + content together (population) — does the integration need to cover all three?

14:38-14:40 — Denise confirms the three flows match her mental model: component level (atomic, maps to "what exists in code," composable directly in Contentful/"Gainsight" [Karl joke: XO likely meant]); layout/template level (e.g., their own team's event/resource page redesign as a template case); and the combined structure+content level, which they're now calling an "experience."

14:40-14:41 — Denise's view on sequencing: start with the middle (template) layer — atomic components are already Figma's strength (lower the Figma-to-code distance there); Figma also remains the exploration surface for variations before settling on a template; the "experience" layer builds on top of the template layer, so template logically comes first.

14:41-14:42 — Zach checks whether "content + structure" includes the Drive-integration-style content-import/mapping workflow (collaborative content authored elsewhere, imported/mapped in). Denise confirms yes — ties to structured content/structured presentation completing an "experience"; this has come up in the Design Partner Program too.

14:42-14:44 — Denise background: Scott built a first Figma plugin allowing content from Contentful to be pulled into a Figma component/page design (unidirectional, Contentful→Figma). There's an argument this bi-directional foundation is a good starting point (rules for what content type new Figma content should create), but it isn't the most prevalent customer need — more of an internal-team pattern.

14:43-14:44 — Karl: business case is easy — nearly every customer wants Figma. But he's still confused on the concrete workflow: do we need to explicitly link Figma components to Contentful components? Is it about templates? Notes we'll likely need to support many flows/models over time, but that's making his head spin trying to find the P0.

14:44-14:45 — Karl proposes a documentation-first / "write the press release" approach: describe the 2-3 designer workflows explicitly (given Figma + XO) before building, since right now the docs read as "tool does X" without a clear designer-experience narrative.

14:45-14:46 — Zach: agrees, and reframes as needing an opinionated point of view on the designer persona and where the line is between Figma and XO — "we're not trying to be Figma," so where do we intentionally stop?

14:46-14:47 — Alex: agrees — the goal is designers shouldn't have to redo their Figma work manually in Contentful. Assembling new atomic components (banners etc.) from atoms is now cheap for developers to code directly, so that's lower priority to automate. Creating a new *page template* is the higher-stakes workflow (CMO-level visibility/review), likely to include example content but centered on structure. Wants: "make this a thing in Contentful, guide me through it" rather than routing through a web team to hand-build the template.

14:47-14:48 — Alex: solving the template-level structural problem likely also unlocks (gestures toward) the third use case — once the target structure is known, populating content/asset bindings becomes easier.

14:48 — Zach: ties this to the Drive integration value prop — let collaboration/approval happen where it already lives (CMO won't review in Contentful); once a Figma template gets sign-off, push it into XO to get a publishable presentation layer/template.

14:48-14:50 — Denise: distinguishes ideation/exploration (Figma is better suited — mature enterprise design teams are already disciplined about reusing existing components, but still explore many layout variations, e.g. during a brand revamp) from "this is the thing we want in production" (Contentful's lane). Today, customers manually annotate Figma for CMS owners/developers to hand-recreate — efficiency and first-time accuracy are the core value props being targeted.

14:50-14:53 — Karl walks the "triangle": if components are built in code and pulled in (so component identity is "safe"/assumed known), is it immediately clear what the corresponding Contentful component is? Denise: not universally true yet, but the gap is closing. Zach/Denise: there's a partial mapping today via the code↔Contentful path (e.g., XO's code-import of components); the open question is how well that maps back to Figma — i.e., closing the third edge of the Figma↔Code↔Contentful triangle. Alex: agrees this mapping work is part of the integration itself.

14:53-14:55 — Karl walks the designer workflow explicitly: build a layout from previously-mapped components → approve it → have it show up in Contentful as a template, with all the underlying design properties/limitations correctly mapped too. Denise: there's likely "devils in the details" here (seen already with Scott's plugin) — if Figma is used the "right" way (proper variables, packaging), mapping is smoother; this is close to Karl's documentation point — need to articulate the Figma usage patterns that make mapping smooth vs. not.

14:55-14:58 — Denise: today's plugin uses AI to do a lot of the inference but has a manual fallback/checkpoint. Second scenario: something in the Figma design has no Contentful equivalent yet (unmapped/new) — what's the workflow for handling that gap/reconciliation? Alex clarifies with an example: some "degrees of design freedom" for a template (e.g., "any of these approved colors as background") are only ever informally annotated in Figma comments, not formally codified — that freedom likely needs to get formally codified in Contentful's system when building the template, since Figma isn't "builder with governed freedom." Denise agrees, and adds a second case: entirely new/net-new components Contentful doesn't know about yet — what's Contentful's role in smoothing that reconciliation process across the triangle?

14:58 — Karl: time check, steps back. Concludes Figma integration is must-have — a clear drag on ExO/XO adoption if not addressed. Proposes structuring the BRD around: what are the possible ways Figma + XO get used together, rank them by importance, and figure out what it takes to build each, from lightest-weight (components-only, everything else done manually in Contentful) up through ideation and review workflows.

14:59-15:00 — Karl: reiterates — absolutely need to do *something* here; the real work is nailing P0 vs. P1/P2 as we go deeper. Notes he's never heard a customer who doesn't want Figma (jokes maybe Adobe itself wouldn't).

15:00 — Denise: the "fancy paint" tool-proliferation risk is real (Alex flagged it), but fundamentally aligned with the broader product direction of moving customers toward structure/governance where it makes sense.

15:00-15:02 — Karl wraps: excited about Brand Guidelines as a strong example of bringing "robust metadata/context layer" capability into the platform in a way that showcases real structural complexity, and could extend to other context types (claims, compliance, etc.). Figma integration is an "absolute must-have" — needs P0/P1/P2 sequencing. Jokes it may be "the child of the Google Drive integration and the GitHub integration," dubs the three (Drive, GitHub, Figma) "our triad." Wraps meeting; Zach asks Karl to send written feedback on the one-pager for future reference.
