---
title: "Alex Wood / Zach — Brand BRD Prep"
date: 2026-06-30
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zach Yankiver, Alex Wood]
customers: []
topics: [brand-audit, brand-compliance, brd, figma-integration, ditto-competitor, salesforce, continuous-learning, review-by-exception, right-to-win]
status: processed
confidence: medium-high
---

# Alex Wood / Zach — Brand BRD Prep

## Executive Summary

Pre-Carl-meeting alignment on the Brand Audit / Brand Compliance BRD. Alex Wood pushed Zach to sharpen the thesis: what is the perimeter of "brand," what workflows are we enabling, and what is Contentful's right to win vs. Ditto and other competitors? Key framing emerged: brand compliance is fundamentally a **publishing review problem**, not a brand-change propagation problem. Contentful's right to win is its position in the content production and distribution workflow — it already holds the content and understands the channel/context, enabling a brand-matrix enforcement agent. The "review by exception" model (agent learns over time, routes to humans only when confidence is low) is the long-term value prop. Also: Figma MCP access, Salesforce integration exploration, and Denise alignment call planned for same day.

## Key Context

### Sharpening the brand opportunity thesis
- Alex Wood's framing questions for the Carl meeting:
  1. **What is "brand"?** Visual? Tone of voice? Product knowledge? The boundary matters — don't be woolly. Prior Miro research was done with Domi to answer this.
  2. **To what end?** Are we enforcing brand within our own AI outputs, or becoming a brand context store any external agent can query?
  3. **What's the business value?** Who buys it, who uses it, can we make money from it?
- Alex Wood's take: prior BRD was too platform-y with no clear scope. A later PRD (shared via Slack during call) got crisper after actual research. Zach should use the PRD as inspiration to challenge, not start from scratch.
- 4-week runway remaining to get to a proposal Carl can react to.

### Brand = publishing review, not brand-change propagation
- Earlier thinking (now deprioritized): when brand changes, go update all content. Alex Wood challenge: how often does brand actually change? Too slow-moving to be the core value.
- **Winning frame**: brand compliance as a **pre-publish review layer**. Content is being assembled for a specific channel, region, content type — the agent enforces the applicable brand rules in that context and routes exceptions to humans.
- Brand varies by context: social media team has different ToV than corporate website. Region, channel, and content type all create a "brand matrix" of rules.
- Contentful's position in the production workflow = natural enforcement point. "Where, if not in Contentful, then where?"

### Review by exception — the long-term value prop
- Insight from an analyst Alex Wood quoted: scaling AI output 100x also scales review burden 100x — human-in-the-loop can't stay human-in-the-loop forever.
- "Review by exception" model: set confidence thresholds; agent routes to human review only when below threshold; agent learns from human corrections over time.
- Brand-specific continuous learning: human edits flagged content → agent captures corrections → doesn't repeat the same errors in same context.
- Key governance question: is the agent learning about *this user*, *this region's brand rules*, or *global brand guidelines*? The learning scope must match the context structure.
- Overlaps with Tyler's continuous learning pipeline proposal but is a distinct use case (brand context memory ≠ prompt optimization).

### Right to win vs. Ditto
- **Ditto** (competitor, not the dating app): lightweight CMS that lives alongside Figma, pitched at Figma conference. Core story: brand context + AI content compliance at scale. Presented by Denise via YouTube link (Zach to share with Alex Wood).
- Ditto's approach: scrapes front-end webpage to infer brand / tone of voice. Starts from scratch for each customer.
- **Contentful's advantage**: already holds enterprise content; content model provides structured understanding of what exists; can audit at scale without scraping.
- Alex Wood caveat: either way you're reading from *some* system — the advantage must be operationalized (e.g., vectorized inputs, structured context).
- Additional moat: integration points with DAM, Figma (forthcoming), and other partners give Contentful access to brand context across multiple dimensions.
- Open strategic question: **build vs. partner vs. buy**? Why did Figma partner with Ditto rather than build it themselves? Same question applies to Contentful.
- Sell to use with Contentful's AI, or sell as a standalone brand context store for any AI? Affects positioning significantly.

### Salesforce integration context
- Carl reached out end of last week about building Salesforce integrations; linked the App Framework docs, asked if Contentful uses them.
- Zach has an old Salesforce Marketing Cloud PRD (previously blocked by pay-to-play). Shared the Contentful Skills docs with Carl instead.
- Alex Wood: until regulatory approval goes through, Salesforce will treat Contentful as an external partner — free sandboxes are unlikely (same dynamic as before).
- Post-regulatory-approval: expect a burst of integration work. Alex Wood framing: a team that can staff small and large projects fast, integrate quickly with AI = "gold dust."
- Alex Wood working with Deborah (and Illy) to understand Salesforce channel patterns — not a "knock something out in Codex" situation; need to understand the XO ↔ channel data flow pattern first.
- Channels (Salesforce last-mile) is the near-term exploration. Zach to stay in loop as regulatory timeline becomes clearer.

### Figma MCP / prototyping
- Alex Wood strongly recommended using **Figma APIs and MCP** rather than scraping for prototyping the Figma integration.
- Figma built their MCP deliberately for the developer workflow (design → code).
- Zach flagged Figma MCP not confirmed allowed in Claude Code / Codex. Alex Wood connected Claude Desktop to Figma MCP live during the call.
- Action: Zach to try Claude Desktop + Figma MCP. If blocked, raise urgent IT ticket, tag Alex Wood.

### Brand discovery pipeline
- Zach added Brand Audit to the roadmap webinar as a customer volunteer opportunity for discovery. Responses pending (call happened same morning).
- Alex Wake's prior research + Alex Wood / Domi's brand research in Miro already exists — don't need net-new discovery until the value hypothesis is narrowed.
- Second round of discovery calls appropriate once the core value proposition and key questions are scoped.

### Post-Carl next steps (if green-lit)
- Dig deeper into existing customer signals from Alex Wake's original Brand Audit BRD work.
- Categorize and group requirements; identify right-to-win positioning.
- Explore build/buy/partner options; work with Adam on competitive landscape (beyond Ditto).
- Align with Denise on Figma integration scope (call later same day, 2026-06-30).

## Customer Signals

None new in this call — prior Alex Wake research is the primary signal base.

## Requirements

- Brand codification layer: capture brand rules across dimensions (visual, tone of voice, channel, region, content type).
- Tooling to assist populating the codification (brand lives in PDFs, scattered docs, heads of brand managers).
- Review agent: given a piece of content + context (channel, region), enforce applicable brand rules, flag exceptions, suggest corrections.
- Learning loop: capture human corrections → reduce repeated errors in same context → progressively reduce human review burden.
- Structured governance: learning scope must be tied to context (user vs. regional rules vs. global guidelines).

## Decisions

- Brand compliance = **publishing review** workflow, not brand-change-propagation. This is the primary use case to explore.
- Contentful's right to win is its **position in the production/distribution workflow** + existing content holdings + integration partner ecosystem.
- "Review by exception" with learning is the differentiated long-term value prop vs. static brand checkers.
- Use existing Alex Wake + Domi/Alex Wood research as foundation; no net-new discovery until value hypothesis is clearer.
- Figma integration prototyping: use MCP/APIs, not scraping.
- Salesforce integrations: hold until regulatory clarity; stay in loop with Alex Wood and Deborah.

## Open Questions

- What is the exact perimeter of "brand"? Visual identity, tone of voice, product names — where does brand end and business intelligence begin?
- Build vs. partner vs. buy for brand compliance? (Explore with Adam)
- Sell brand context as Contentful-AI-only, or as a standalone store for any agent?
- How does the learning scope map to governance structure (user / regional / global brand rules)?
- How often does brand actually change? (Alex Wood's challenge to prior over-indexing on change propagation)
- How many customers volunteered for brand audit discovery from the roadmap webinar?
- What do Salesforce channel integrations need in terms of XO data flow patterns before building can start?

## Action Items

- [ ] **Zach** — Share Ditto YouTube video link with Alex Wood (competitor: brand context CMS that works with Figma, presented at Figma conference; Denise shared it).
- [ ] **Zach** — Try Figma MCP connection in Claude Desktop (Alex Wood connected during call). If blocked, raise urgent IT ticket and tag Alex Wood.
- [ ] **Zach** — Call with Denise later today (2026-06-30) to align on Figma integration scope before Carl meeting.
- [ ] **Zach** — Read the existing Brand Audit PRD (shared by Alex Wood in Slack during call) as foundation for BRD — don't start from scratch.
- [ ] **Zach** — If Carl green-lights: deepen customer signal synthesis, group requirements, explore build/partner/buy with Adam.
- [ ] **Zach** — Stay in loop with Alex Wood and Deborah on Salesforce channel integration patterns and regulatory timeline.

## Links And Source References

- Raw transcript: `~/personal-context/projects/applied-ai-solutions/sources/2026-06-30-alex-wood-brand-brd-prep.txt`
- Related: [Alex / Zach — Brand Audit & Context Platform BRD (same day)](./2026-06-30-alex-brand-audit-context-platform.md)
- Related: [Ben 1:1 June 23](./2026-06-23-ben-1-1.md) — Brand Audit BRD rewrite with Prashant context
- Related: [Figma Integration Sync with Denise](./2026-06-23-figma-integration-denise.md)
- Ditto competitor: presented at Figma conference, YouTube link shared by Denise (not captured)
- Existing Brand Audit PRD: shared by Alex Wood via Slack during call (link not captured)
- Brand research: Miro board (Alex Wood + Domi, prior work)
