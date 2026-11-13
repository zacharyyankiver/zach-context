---
title: "ExO Design Sets Architecture Review"
date: 2026-10-29
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Ben Golden", "Tyler Pina", "Andrew Westgard", "Chris Dun", "Daniel Werner", "Manuel Spagnolo", "Jared Jolton"]
customers: ["Snap", "MYOB", "Porsche", "Mercedes"]
topics: ["ExO", "design-sets", "RFC", "DTCG", "semantic-design-properties", "composed-components"]
status: processed
confidence: medium
---

# ExO Design Sets Architecture Review — ~October 29 2026

> Date estimated from the identical `ExO Design Sets Review.txt` file, last modified 2026-10-29. It was re-exported as "Arch Review" on 2026-11-13.

## Executive Summary

This was a live review of Tyler Pina's Design Sets RFC with architecture reviewers Chris Dun, Daniel Werner and Manuel Spagnolo. Their pushback was mostly about product and timing, not technical design.

**Outcome:** everyone agreed the problem is real. Manuel said "I've been clicking through 50 dropdowns." The reviewers want to measure twice and cut once before building.

**Agreed next step:** prototype multiple solution options and validate them directly with DPP customers before finalizing. The options are the proposed design-property-union type, a separate entity, and Daniel's semantic design properties.

## Key Context

- **Zach/Ben framing:**
  - Design Sets came out of DPP feedback. Designers group design properties into named variants; marketers pick one.
  - Many ICP design systems aren't mature enough to do this in code.
  - Ben: don't force customers to change their design system before adopting ExO.
- **Chris Dun:**
  - The DSM/design-system layer may be the better place. DTCG already supports token sets and modifiers/contexts (light, dark, high-contrast).
  - Porsche's atomic-to-template system shows the trade-off between granularity and flexibility.
  - Risk of "content modeling all over again," where customers back themselves into a corner.
  - Signal comes from a small cohort. Is this the ideal solution, or just the best one under time constraints?
- **Tyler Pina:**
  - The RFC moved from a separate-entity approach to adding "design set" as a third type in the design-property union. That's simpler, with no new endpoints or binding-like reference nesting.
  - Marketer and designer UX is identical either way. Only developers are affected.
- **Ben's concern:** prefer what's easier for the *customer* to maintain over what's easier for us. A separate entity intuitively seems closer to feedback.
- **Daniel Werner:**
  - Pointed to Scott Rouse's semantic design properties exploration (wiki page plus Amr's UX mocks), which groups props into one semantic knob.
  - Possibly less complexity and fewer new customer-facing concepts.
  - Asked whether the problem is at the coded or composed level.
- **Andrew Westgard:** value is at the **composed-component** level. Coded components should use their own enums. Amr's mocks align with Design Sets.
- **Manuel:** aligned on the problem, not on timing. He sees it as a one-off setup cost, with bigger problems like ~1s API latency.
- Zach clarified this is not the top ExO urgency. The goal is alignment so work can start.

## Customer Signals

- Snap: long, poorly named token lists make marketer choices painful. The ask was not explicitly "groups."
- A high share of the small DPP cohort is asking for this.

## Decisions

- Need is agreed. The solution is not finalized: validate prototypes with customers before building.

## Open Questions

- Design-property union type vs. separate entity vs. semantic design properties?
- Solve in the design system/DTCG layer or in ExO?
- Is now the right time, given other ExO priorities?

## Action Items

- **Zachary Yankiver:** Work with Tyler Pina and Andrew on prototypes for each solution option and share them with DPP customers for feedback.
- **Tyler Pina:** Build prototypes showing developer paths for the union-type, new-entity and semantic-design-property options.
- **Daniel Werner:** Share the semantic design properties wiki page.

## Links And Source References

- Raw transcript: [sources/2026-10-29-exo-design-sets-arch-review-transcript.txt](../../../../sources/2026-10-29-exo-design-sets-arch-review-transcript.txt)
- Related: [Design Sets Prototyping Strategy](2026-10-26-design-sets-prototyping.md), [Weekly Product Design Review](2026-11-06-weekly-product-design-review-design-sets.md)
