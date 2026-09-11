---
title: "Upgrade Updates + DSI"
date: 2026-09-08
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Konstantin Shtondenko"]
topics: ["dsi", "exo-upgrade", "visual-modeler", "component-import"]
status: processed
confidence: medium
---

# Upgrade Updates + DSI

## Executive Summary

Zach and Konstantin 1:1 check-in covering two threads: realigning the ExO Upgrade tool's DSI/component-import flow after pushback from Ben, and a preview of Konstantin's team's new general visual modeler for ExO. On the upgrade tool, Konstantin's team is restructuring their ETL process to split "bring components into Contentful" from "create composite components/templates" into two distinct steps, which introduces a need for reconciliation/validation between the two. On the visual modeler, Konstantin described a new schema/composite viewer (feature-flagged, tied to M1 entitlement) that lets users visually inspect ExO content types, templates, components, and data bindings, including a low-effort heuristic to embed a customer's Storybook page as an iframe if a Storybook URL is present in the component's description field. Expected to ship "today or tomorrow." Zach asked to be notified as soon as it's available so he can demo it to his team. Closed with a scheduling check-in on Clorox, owned by Konstantin.

## Key Context

### DSI / Component-Import Realignment
- Ben pushed back on the prior approach to the ExO Upgrade tool's handling of components, prompting Konstantin's team to restructure their ETL process.
- New approach splits the process into two distinct steps: (1) bring existing customer components into Contentful via DSI/component import, then (2) separately create composite components/templates from those imported components.
- Splitting these steps introduces a reconciliation/validation need — checking that composites created in step 2 correctly reference/align with the components brought in during step 1.
- Team's preferred internal terminology going forward: "DSI" or "component import," rather than other prior naming.

### New ExO Visual Modeler (Konstantin's Team)
- New general visual modeler for ExO: a schema/composite viewer letting users visually model and drill into ExO content types, templates, components, and data bindings.
- Shows coded components composed together and composite/sub-component relationships (what's accepted vs. exposed by a given composite).
- Low-effort heuristic included: if a Storybook URL is present in a component's description field, the modeler can embed that Storybook page directly as an iframe — giving a quick way to cross-reference the visual model against the customer's actual component documentation.
- Feature-flagged and tied to M1 entitlement.
- Expected to ship "today or tomorrow" (as of this 9/8 meeting); a button is planned for the "feature preview center" to surface it.

## Customer Signals

- Clorox referenced as an upcoming customer scheduling item (Konstantin-owned follow-up), no further detail captured in this session.

## Requirements

- ETL restructuring for ExO Upgrade must reconcile/validate composites created in step 2 against the components imported in step 1, to avoid mismatches introduced by splitting the previously-combined process.

## Decisions

- Confirmed the two-step ETL split (bring in components, then create composites/templates) as the direction going forward for the ExO Upgrade tool, in response to Ben's feedback.
- Confirmed "DSI" / "component import" as the preferred terminology for this capability going forward.

## Open Questions

- What exact reconciliation/validation mechanism will be used to confirm composites correctly reference components after the ETL steps are split?

## Action Items

### Zach
- [ ] Ask Konstantin to Slack/notify as soon as the new ExO visual modeler is available, so Zach can start playing with it and demo it to his team.

### Konstantin
- [ ] Follow up on Clorox scheduling.

## Links And Source References

- Raw transcript: [`sources/2026-09-08-upgrade-updates-dsi-konstantin.txt`](../../sources/2026-09-08-upgrade-updates-dsi-konstantin.txt)
