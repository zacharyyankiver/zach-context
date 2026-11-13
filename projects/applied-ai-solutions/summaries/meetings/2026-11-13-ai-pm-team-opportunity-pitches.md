---
title: "AI PM Team Meeting (Applied AI + Platform) — Opportunity Pitch Round"
date: 2026-11-13
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Alex Wood", "Alex Wake", "Ben Golden", "Stephen Gormley", "Bethany Thorn", "Konstantin Shtondenko"]
customers: ["Meta", "Halon", "Formula One", "Complet", "Fin"]
topics: ["agent-strategy", "org-design", "context-layer", "customer-service-agents", "reviews-platform", "process-context", "Brand Audit", "skills-pipeline", "AI ToS"]
status: processed
confidence: medium
---

# AI PM Team Meeting (Applied AI + Platform) — Opportunity Pitch Round — ~November 13 2026

> Date estimated. The transcript was exported about 20 minutes after the meeting ended on 2026-11-13, and the meeting references "early November."

## Executive Summary

Alex Wood opened with three org updates:

- **New-SKU timing:** the SKUs go live Feb 23, but selling on Org62 slips a month.
- **AI Terms of Service:** the overhaul lets Contentful look at customer AI inputs to improve its AI products.
- **Possible agent-ownership realignment:** this group could own "the Contentful agent" end to end.

He framed three agent customer outcomes: Contentful's own agents, bring-your-own-agent (extensibility), and customer-deployed agents grounded in Contentful content. Alex Wake then ran a round of ~1-minute BRD opportunity pitches:

- **Alex Wake:** "ContentForce," Contentful as the context layer.
- **Zach:** a governed knowledge source for customer-service AI agents.
- **Bethany:** a reviews/governance platform that mixes human and agent review.
- **Stephen:** process context for coordinating content work.
- **Konstantin:** not prepared.

Scoring happens async on a 1–5 sheet (5 = best), with qualitative comments. Discussion continues next week. Leadership steer: work on what helps sell, avoid platform-only BRDs, and keep the focus narrow.

## Key Context

- **Org realignment (Alex Wood):**
  - Berlin's temporary ExO squads are being folded back into permanent ownership over the next few weeks.
  - Alex would rather re-shuffle domains around January.
  - He's floating that this group owns the overall agent experience. Other teams would contribute skills and tools, almost as part of the definition of done for new CMS features.
  - Suki would need to be involved. Open edges include automations/workflows ("safe operations") and search.
- **Three agent domains:**
  1. Contentful agents (content ops, experiences, brand; optimization deferred).
  2. Bring-your-own-agent: Claude/AI plugins, MCP, skills. Possibly split by developer vs. marketer.
  3. Customer agents: content semantics, context pools, real-time delivery.
- **Skills pipeline (Ben):** skills added to platform agent behavior should also be published to the open-source repo and to frontier-provider plugins. Alex wants to run both tracks (platform agents vs. skills/plugins) until the market picks a winner, sharing as much work as possible.
- **Leadership bar (Alex Wood):** next year the focus is on anything that meaningfully helps sell. Everything else is noise. Otherwise the group becomes a "cost line item."
- **Ben:** Contentful product's Achilles heel is lack of focus. Narrow down rather than bundling the overlapping ideas.

## Pitches

1. **ContentForce / context layer (Alex Wake).** Enterprises have siloed knowledge (LMS, KMS, support portals, CMS) that agents can't reason over.
   - Signals: Meta and Halon dump content into Contentful and then into a search index for sales agents. Formula One personalizes via Data360 with a custom system.
   - Proposed enablers: taxonomy, a search platform, background agents. The advantage is joint go-to-market with Salesforce.
   - Pushback:
     - Stephen asked about right to win.
     - Zach said it's too platform-centric and should be bundled with an existing BRD like Brand Audit.
     - Alex Wood wants clarity on the use case: context for content-creation agents vs. customer-facing agents.
2. **Governed knowledge for customer-service agents (Zach).** Customers already store help docs and blogs in Contentful. The missing piece is managing and serving that context to service agents.
   - Tie-ins: Agentforce, the Fin acquisition, and Matt Middleton (now at Fin) reaching out about a partnership.
   - The market is broad: any company with an online presence has a help agent.
   - Stephen's challenge: does structured content still matter when agents handle unstructured content well?
   - Alex Wood's reframe: **consistency** between internal agent knowledge and external help content served to humans, ChatGPT and Claude. A unified content layer could be the hook. It needs validation and may turn into a marketing vs. knowledge-management trade-off.
3. **Reviews platform (Bethany).** Translations beta research shows that the review workflow makes people faster and builds trust in AI.
   - Proposed: a single human and agent review/governance layer.
   - Alex Wood's framing: solve the AI-created **review bottleneck** with auto-approval rules and confidence scoring. Complet's Marius asked for high-confidence items to pass automatically.
   - Ben: external review for people who aren't Contentful users (link sharing with pseudo-authentication). Konstantin: "imagine if Google Drive required inviting a user before sharing a link."
   - Alex Wood: Contentful's workflow features have low adoption. Owning governance of the content workflow makes Contentful sticky.
   - Bethany: "someone has to get their arms around this." Too many one-off review features are being built.
4. **Process context for coordination (Stephen).** Help marketing teams ship approved changes across teams and tools without coordinating every step by hand.
   - Contentful is the last publishing mile, so it can store the decision context around content (for example, the Claude conversation that produced it).
   - That data could drive bottleneck suggestions, reduce churn, and lower the barrier to production.
   - Alex Wood clarified that this is "process context," not an Adobe Workfront competitor. Konstantin linked it to a planning canvas.

## Customer Signals

- Meta and Halon: using Contentful plus an external search index to feed sales agents.
- Formula One: custom Data360 personalization at delivery. Marketing context already lives in Contentful.
- Complet (Marius, Content Ops beta): wants confidence scores to drive auto-publish vs. flag-for-review.
- Fin (Matt Middleton): partnership interest in feeding Contentful content into Fin chatbots.
- Translations linguists are often outside Contentful, so external review is needed.

## Decisions

- Voting is async on a 1–5 scale (5 = best) plus qualitative comments. The vote informs focus and is not a winner-takes-all decision. Discussion continues next week.
- Any BRD must show end-to-end value tied to selling, not a platform-only capability.

## Open Questions

- Does this group formally own "the Contentful agent," and when? (Alex Wood prefers January.)
- Where do automations/workflows and search sit relative to the agent missions?
- Right to win for a context layer beyond content already in Contentful?
- Is structured content still valuable for customer-service agents, or is consistency the real value?
- Which comes first among context, reviews, and process context, and how should the overlapping pitches be split into focused BRDs?

## Action Items

- **Zachary Yankiver:** Score all pitches 1–5 in Alex Wake's spreadsheet and add qualitative comments before next week's discussion.
- **Zachary Yankiver:** Refine the customer-service-agent pitch. Validate the value of structured content and consistency, and decide whether to bundle it with Brand Audit or the context-layer work.
- **Alex Wood:** Turn the Miro sketch of agent domains and customer outcomes into a shared doc for comments.
- **Alex Wake:** Share the transcript with Konstantin and post voting results in the channel.

## Links And Source References

- Raw transcript: [sources/2026-11-13-ai-pm-team-opportunity-pitches-transcript.txt](../../../../sources/2026-11-13-ai-pm-team-opportunity-pitches-transcript.txt)
- Prior meeting of this group: [2026-08-19 AI PM Team Meeting](2026-08-19-ai-pm-team-meeting-applied-ai-platform.md)
