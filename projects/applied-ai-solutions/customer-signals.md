# Customer Signals

## Vercel Integration - 2026-06-16

- Marketers need to move faster without engineering support for every page or experience update.
- Enterprise teams need governance across locales, geographies, products, and sites without multiplying content or implementation complexity.
- Partner ecosystems are moving toward platform-to-platform procurement and setup flows, where customers can configure Contentful from Vercel or v0 without leaving that workflow.
- Experience payload performance, caching, and cache invalidation matter because marketer flexibility must not regress developer control or site speed.

## Stage/Merge and Assets Strategy - 2026-06-16

- Design partners and users need confidence about what will happen before publishing or merging staged changes.
- Component import workflows need a resolution path for breaking or material component changes, not just warnings.
- Asset UX remains a durable pain point and should be strengthened with more evidence in the new assets BRD.
- Salesforce-related conversations reinforce the value of Contentful as a governed layer for ready-to-use content and assets.
- DAM metadata and asset governance may become useful context for brand audit and AI workflows.

## DPP CTFL Phase 2 Technical Kickoff - 2026-06-16

- Design partners need structured onboarding, not just access and scattered context, to begin building with XO successfully.
- Teams want reviewable, correctable design system import flows before changes are pushed into Contentful.
- Real design systems include both atomic and composite components; adoption guidance needs to support transition states.
- Editors need some layout flexibility, including responsive behavior, but teams are wary of exposing low-level manual styling controls.
- Preview setup and documentation are critical because teams need confidence before publishing or using private preview functionality.

## CSM Intro With Josh Walker - 2026-06-16

- SimpliSafe wants Contentful to be more accessible to non-technical users.
- SimpliSafe wants to pull data from OneDrive and Google Docs, work where users are comfortable, then bring that content into Contentful.
- SimpliSafe is in the ExO Design Partner Program and wants a visual interface for managing content after import.
- CSV import may be useful for SimpliSafe alongside Google Docs and OneDrive import.
- Customers may need brand-governance support in Contentful, including ways to store guidelines and flag or prevent content that falls outside brand rules.
- Brand context may live in PDFs, Figma, or other existing systems, and discovery needs to understand which sources customers trust.
- CSM books of business may surface customers with useful custom-app examples and common custom-app use cases.

## Figma Integration Final BRD Review - 2026-07-20

- Zero exceptions in Denise Stokowski's customer research: every customer conversation has surfaced a stated need for Figma import, regardless of how structured their Figma usage is.
- Large-enterprise ICP norms (working assumption, not yet validated with hard data): design work is expected to be handed to the dev team pixel-perfect and ready to go, which pushes the integration toward structured/disciplined Figma usage rather than freeform "make this pretty" usage.
- Only a small percentage of customers specifically want content imported from Figma (most content-import demand points to other sources like Google Docs); pairing a Figma template with real existing content (via Scott Rouse's widget) resonated as valuable for previewing templates with real text.
- Contentful's own web team is a real-world example of the idiosyncratic content-from-Figma ask — reinforces it's a real but non-majority use case.

## Contentful + Hallmark — ExO Demo - 2026-09-01

- Hallmark (Brandon Wimberly): ExO's component/template/design-system-collection model is "exactly what I was hoping to see" — direct contrast to their current tool, Salesforce Page Designer, described as not robust and restrictive.
- Hallmark (jessi kamler): compared the component/template tree structure favorably to their internal tool "PDX"; wants to see the visual/interface layer once available (currently form-based, no visual preview yet).
- Hallmark (travis, designer): repeatedly probed whether a designer can swap a component's styling (e.g., button color for a seasonal campaign) via manual value entry — confirmed yes, but only if that value already exists on the front end; new styling/spacing not already tokenized still requires dev support.
- Hallmark (jessi kamler): flagged the team would likely need heavy dev involvement to set this up correctly, pending confirmation from their dev lead ("Kishore," not on the call) on bandwidth.
- Hallmark (Uriel Reyes): front-end framework choice (e.g., SFRA vs. Next.js) is a major open variable materially affecting how much design flexibility is realistically achievable.
- Hallmark (Brandon): core tension framed as a spectrum — ~75-80% of initiatives fit "existing components + configuration," ~20-25% are fully custom builds needing product/tech regardless; the real gap is the in-between case — a UI (not functionality) tweak that falls just outside current component support, today requiring a full dev/roadmap cycle for what feels like a small ask. Directly asked about inline CSS override capability for these cases (confirmed unsupported today if the override doesn't already exist on the front end).
- Hallmark (Brandon): expects the need for ad hoc component changes to drop substantially once components are properly configured (with the right tokens/options) from the start — current need is inflated by outdated/legacy components and no efficient small-update process.
- Hallmark (Taryn Coleman): requested sandbox/trial access for team members; noted an internal kickoff (week of 2026-08-25) with marketing/data teams compiling additional use cases into a shared document for Ethan.
- Hallmark is not currently on Contentful (had a past instance); leaning toward single-space, multi-channel architecture, with Crayola (a separately branded Hallmark property) flagged as a likely future multi-space candidate.

## Weekly Figma Check-in - 2026-09-02

- Indirect: an unnamed workshop partner (workshop week of 2026-08-25/26, possibly "Envoy" or "Accenture" — needs confirmation) independently converged on the same "group properties into a state/variant" workaround Scott Rouse proposed, after only 2-3 hours in XO — read as a signal the Figma/XO component-state gap is real and prioritizable, not purely theoretical.
