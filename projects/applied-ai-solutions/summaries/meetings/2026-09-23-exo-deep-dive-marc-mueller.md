---
title: "ExO Deep Dive feat. Marc Mueller"
date: 2026-09-23
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Zachary Yankiver
  - Marc Mueller
  - Jonathan Stoye
  - Josh Lewis
customers:
  - MYOB
topics:
  - ExO
  - public-private-properties
  - binding
  - collections
  - queries
  - external-content
  - channels-destinations
  - design-partner-program
status: processed
confidence: medium
---

# ExO Deep Dive feat. Marc Mueller

## Executive Summary

Marc Mueller ran a live-demo "deep dive" session on Experience Orchestration (ExO) covering ten planned topics: public vs. private properties (content, design, slots), merging properties, deep binding, nested binding, merging parameters, collections/loopers, queries, binding to external content (cross-space, native external, custom external references), and channels/destinations routing. Jonathan Stoye (product/eng lead on ExO) added design rationale and framing throughout, Josh Lewis asked about implications for translations of static vs. dynamic experiences, and Zachary Yankiver raised a specific Design Partner Program (DPP) concern — several partners, including MYOB, want design properties to default to **private** rather than **public**. The session was framed as a working demo against still-changing, feature-flagged functionality ahead of ExO's broader beta. Note: transcript speaker labels are inconsistent — nearly all presenter/demo dialogue is attributed to "DEN Zuni" in the raw transcript, but context (the closing "Nice job, Marc, thanks for this") confirms this is Marc Mueller; this appears to be a Zoom transcription/labeling artifact rather than a distinct participant.

## Key Context

- **Coded vs. composed components**: Coded components map 1:1 to the customer's codebase. Composed components live in the ExO platform and can be assembled from coded components and other composed components.
- **Public vs. private properties**: At the composed-component level, content properties, design properties, and slots can each be marked public or private.
  - Public properties are exposed to whatever consumes the component one level up (another component, a template, or an experience).
  - Private properties are locked at that level and not passed further up the tree.
  - **Current default behavior**: optional content properties default to **private**; required content properties default to **public**; design properties default to **public**. Marc called the current default behavior "questionable" and said it should probably change.
- **Governance framing**: In customer-facing conversations this public/private mechanism is referred to as "governance" — it lets designers create guardrails so editorial/marketing teams can only build experiences within brand-approved bounds. This also extends to an "agent story" (future capability to say an AI agent is allowed to change X/Y/Z properties but not others).
- **Multi-brand use case**: Public/private properties support multi-brand and multi-space setups — e.g., a button component that can be blue or purple; wrapping/narrowing it lets template A only expose blue (brand A) and template B only expose purple (brand B).
- **Jonathan Stoye's recommended pattern**: rather than exposing every option on a low-level atomic component (e.g., a base "Button"), wrap it in a higher-level composed component (e.g., "Button Primary") that only exposes a governed subset of options per brand/template. Directly manipulating the atomic component (as shown live in the demo) is likely not the primary real-world use case.
- **Layout components pattern**: recommend building a highly flexible base layout component (e.g., "Flex" with ~10 design properties) and then wrapping it into more opinionated composed variants that expose only 2-3 choices to non-technical/marketer personas.
- **Design property default discussion (DPP feedback)**: Zach explicitly raised that "a few DPP customers, including MYOB, have asked for the default to be private" for design properties. Jonathan initially misspoke (said default is private), then corrected himself — design properties currently default to public; content properties (when optional) default to private. Jonathan explained the public-default design rationale: engineering wanted to avoid an "opt-out" model where every design property on every nested component gets exposed by default, since composing multiple components with several design properties each multiplies quickly into 15-30+ exposed options for a marketer. He characterized the current default as "just an opinionated way to get started" that could become configurable later if customers push back — which is exactly the DPP/MYOB feedback happening now. Marc confirmed the DPP Plus session held the day before (2026-09-22) surfaced the same ask from other partners.
- **Merging properties**: Content or design properties from multiple sibling components can be merged into a single control at the parent level via a "merge" arrow in the UI. Example: two "example" components each with a `size` design property merged into one `size` control that drives both underlying components simultaneously (selection does not collapse to sub-selections — merging always produces a single unified selector). Jonathan gave a concrete use case: aligning multiple text elements in a hero section, or applying one color choice across all text/visual elements in a composed section, without having to update each piece individually. Design Sets were flagged as an upcoming feature that will make merging more powerful in combination.
- **Binding — deep binding**: When binding a component's parameters to a content entry, you can select not just top-level fields of the bound entry but fields of *referenced* entries (e.g., binding a "promo card" to a `session` entry, then reaching through `session.track` to pull the track's `name` and `description`). This works up to 3 levels deep in the UI and "essentially infinitely deep" via the API. Demo content model: Event → Session → Speaker / Track / Venue (conference-style model).
- **Binding — nested binding**: If a child component (e.g., "promo card") already has bindings configured for a specific content type (e.g., `track`), a parent template can reuse that pre-built binding by passing through a reference of the same type, rather than re-declaring every field mapping. Example: a "session details" template binds to `session`, and rather than re-mapping every track field again, it passes `session.track` straight into the promo card's existing track binding ("inherited" binding). Benefit: avoids re-defining bindings every time a component that already "knows" how to handle a content type is reused, especially in large templates with many pre-configured components.
- **Three ways to achieve the same binding result** (explained via live comparison): (1) nested/inherited binding (reuse existing child binding, pass a reference straight through), (2) manual reference at the experience level with a second independent parameter (more flexible but disconnected from the actual content relationship, requires selecting multiple entries manually), (3) detach + deep bind again at the parent level (re-select every field manually — what nested binding avoids).
- **Jonathan's context on why so many binding methods exist**: many binding methods were designed based on lessons learned from Contentful **Studio**. Concrete customer use cases for some of the more advanced methods don't exist yet (design partner base is still small), but the team expects customers will hit these needs as they scale. Marc joked his goal is to keep adding more binding methods "to torment everyone for the next year."
- **Merging parameters** (distinct from merging properties): When several sibling components (e.g., three "promo cards") each expose an inherited/bubbled-up parameter, those parameters can be merged into a single top-level parameter so that assigning **one** content entry populates all of them at once. Example use case: a product detail page template made of multiple components that all expect "product" data — merging avoids having to map the same product to each component separately; one selection drives the whole template. Demo hiccup: leftover parameters from previous "data assembly" saves in the API had to be manually cleaned up before merging would take.
- **Collections**: A content-property type representing an array of objects. Two ways to create them:
  1. **In a coded component**: define a content property of type "collection" (as opposed to "JSON," which is a 1:1 mapping to a JSON field). Add fields (e.g., title, description) that define the shape of each object in the array. This maps to multi-reference fields in the content model (e.g., a session's `speakers` field). The array must then be handled in code by the developer.
  2. **Loopers** (composed-component-level, no-code alternative): Add a "Looper" node inside a layout component (e.g., "Columns"); dropping a component (e.g., "Media Text Column") inside the looper auto-creates a collection property shaped by that component's exposed fields. This removes the need for a dedicated "list" coded component (e.g., no need for a separate `MediaTextColumns` component in the codebase) — the platform handles iteration.
  - **API response behavior**: the Looper itself never appears in the API response — only the resulting rendered component instances do (e.g., two "Media Text Column" entries inside a "Columns" slot for two speakers). The renderer/SDK does not need to understand loopers at all; it just renders whatever coded components appear in the response, effectively "moving the for-loop out of the code" and keeping the renderer "dumb."
  - Multiple attendees discussed layout/container primitives: ExO does not ship a free container/layout component (unlike Studio, which shipped ~10 built-in components via its SDK). Rationale (Jonathan/Marc): a container has to exist in the customer's codebase too (it needs to translate to something like a `<div>`), so Contentful can't presume what that should be. This is a deliberate architecture shift from Studio: Studio's built-in components lived in the SDK, which forced customers into using the SDK and made supporting multiple frameworks harder. Removing that means (a) using the SDK with ExO is now optional — customers can fully self-roll rendering — and (b) framework support is thinner/easier to add; three frameworks are already supported for the SDK. A design partner reportedly asked the day before why they don't get a free container component, similar to the pushback on default property visibility.
  - Forma36 has Flex/Box layout primitives customers can use; some design partners lack equivalent primitives and were confused ("okay, now where are those components?") after being used to Studio providing layout for free.
- **Queries**: A dynamic alternative to manually referencing content — a query parameter lets a component pull a filtered/sorted list of entries of a given content type at render time, without manual curation.
  - Configurable: limit (e.g., top 3), sort field (built-in fields like first published at, ID, published at, unpublished versions, or any eligible sortable custom field such as name or job title), and sort direction (ascending/descending).
  - **Locked vs. unlocked** (parallel concept to public/private): by default a query's configuration is "locked" — whatever the component author configures (e.g., 3 speakers sorted by name) is fixed wherever the component is used. Unlocking it lets whoever uses the component at the experience level override limit/sort at that level.
  - **Filtering (in progress, not yet available)**: planned to allow filters on top of queries — e.g., "only posts from this author" or "only entries where a number field is less than 100" — expected to land in the same general timeframe as beta.
  - **Curation (references) vs. query — when to use which**: references/curation preserve explicit order and intentional selection (e.g., "related posts" hand-picked and ordered); queries are for "give me the latest N" style dynamic lists where you want fresh content automatically without republishing (e.g., adding a new speaker entry makes it appear in a query-driven list without touching the experience).
  - **Dynamic vs. static experience distinction** (raised by Josh Lewis, relevant to his translation workstream): A query-driven list is "dynamic" in the sense that content changes automatically as entries are published, but the team's working definition of a true "dynamic experience" is one where you can pass parameters into the API request (e.g., item count, sort order, or eventually a filter value sourced from query params) and get a different response per request — enabled via an "Enable Dynamic" checkbox on a query. The deeper vision for dynamic experiences (referenced as coming, tied to a "slug"-based approach) is a single experience that resolves per-entry via something like a product slug or speaker slug passed to the API, rather than creating one experience per content entry.
  - Josh flagged an open problem for his translation workstream: how do you translate content in an experience that can silently change without republishing (new speakers appearing in a query without republish)? Flagged as something to work through with Bethany.
- **Binding to external content** (feature-flagged, still in progress) — three categories:
  1. **Cross-space references**: content entries referencing entries in a different Contentful space (demoed with an "actor details" content type in one space referencing `actor` entries and a multi-reference to `movies`/`series` entries living in separate spaces/environments: "demo space movies environment" and "Marc Sandbox series environment"). Fields from the other space appear selectable in the binding UI exactly like local fields, with a visual indicator showing the cross-space source.
  2. **Native external references**: references resolved through an installed Contentful app exposing a GraphQL schema (demoed with a custom "Rick and Morty API" app built via ChatGPT-assisted work, exposing `character`, `location`, and `episode` resources). Binding UI shows fields from the app's GraphQL schema and indicates which app is providing the entity.
  3. **Custom external references**: not yet built; the demo combined cross-space + native external references into a single "character details" template (character image/name from the native external Rick and Morty API source, voice actor name pulled cross-space, and a deep-bound collection of episodes the character appears in, each mapped to name/episode number/air date).
  - **Status**: cross-space and native external references are functional behind a feature flag; custom external references (e.g., a Shopify app integration) are pending — blocked on extending the management GraphQL schema to support custom external reference schemas, which "Squad One" is currently building; estimated ~2 sprints away at time of the call. There was discussion of possibly shipping a release that includes only cross-space + native external support sooner, to get it into design partners' hands before custom external references are ready.
  - This combination (external content + dynamic experiences + upcoming "conditional rendering in the tree") was called out as becoming very powerful together, allowing experiences to combine many content sources and branch based on what exists.
- **Channels and destinations** (feature-flagged, UI still in development, no full working demo — routing UI had a bug live during the call where existing experiences didn't populate as expected):
  - Solves the problem of how a website resolves which ExO experience (referenced today only by opaque ID) to render for a given route/path.
  - New "Destinations" concept in environment settings, modeled conceptually like Next.js folder-based routing. Each destination (demoed as `example.com`) contains nodes that are one of: an experience, a redirect, or a folder.
  - Example demoed: mapping the home path (`/`) to a specific experience so that the Experience Delivery API (XDA) can be queried by channel + slug/path rather than by raw experience ID.
  - Planned: path-based dynamic resolution (e.g., `/blog/{slug}`) that resolves the correct experience automatically, tied into the dynamic-experience work.
  - Also supports generating a sitemap from the destination tree (primarily for SEO) and native 301-style redirect support at the API/platform level (previously something customers had to hard-code).
  - Strategic framing (Jonathan/Marc): this decouples the developer's rendering code from needing to know which experience ID a marketer created — the web app can become close to "just components + a single catch-all route" that asks ExO which experience to render, moving routing/mapping logic out of customer code and into the platform. This mirrors a broader ExO goal of letting different roles (marketers vs. developers) work more independently.
  - SDK status: the latest SDK version already supports destinations; sitemap support is being worked on next. The underlying API is already available to design partners even though the destinations UI is still a few weeks from being ready for design partners.

## Customer Signals

- **MYOB** (named explicitly): Along with a few other Design Partner Program (DPP) customers, MYOB has asked that **design properties default to private rather than public**. Zach raised this directly as feedback surfaced through the DPP; Marc confirmed the same theme came up independently in the DPP Plus session the day prior (2026-09-22) from other partners as well.
- Unnamed design partner: asked (in a separate session the day before) why ExO doesn't provide a free layout/container component out of the box, similar to Studio's built-in components — engineering's answer is that a container has to correspond to something concrete in the customer's own codebase (e.g., a `<div>`), so it can't be provided generically.
- General DPP sentiment (unattributed): customers previously on Contentful Studio, which shipped ~10 built-in layout/utility components via its SDK, are running into gaps now that ExO deliberately does not ship equivalent components for free — several partners lack layout primitives like Forma36's Flex/Box and were confused about where those went.

## Requirements

- Design properties should likely support (or move to) a private-by-default option, per repeated DPP feedback (MYOB and others) — flagged by Jonathan as something the team could make configurable later, though not planned for the immediate term as of this call.
- Filtering on top of queries (e.g., filter by author, or numeric field thresholds) is required to make queries more broadly useful; in active development at time of call.
- Custom external references need the management GraphQL schema extended to support their schema shape before they can ship (owned by "Squad One").
- SDK needs to fully support destinations (already done in the latest version at time of call) and sitemap generation (in progress).
- Channels/destinations UI needs further development before general design-partner availability (a few more weeks out per Marc).

## Decisions

- Current default visibility behavior: optional content properties default to private; required content properties default to public; design properties default to public. This was implemented as "an opinionated way to get started," explicitly acknowledged as open to revisiting based on customer feedback (e.g., MYOB's ask).
- ExO deliberately does not ship a free layout/container component (unlike Studio), because a container needs a corresponding implementation in the customer's own codebase; this is a considered architectural stance, not an oversight.
- The team may ship a scoped release covering only cross-space and native external references first (holding back custom external references) so design partners can get access sooner, given custom external references are blocked on other schema work.

## Open Questions

- Should the default visibility for design properties change from public to private, given repeated DPP feedback (MYOB and others)? No decision was made on this call — Marc said the team should "definitely follow up."
- How will static-experience translations work when content in a query-driven collection can change (new entries appear) without republishing the experience? Flagged by Josh Lewis as an open problem to work through with Bethany; no resolution reached in this session.
- Exact timeline for custom external references beyond the rough "~2 sprints" estimate given by Marc.
- Whether/how the "Enable Dynamic" query mechanism will support pulling filter values directly from incoming API/query parameters (e.g., a search bar term) — Marc said this "ultimately should be possible" once filtering ships, but it's not built yet.
- Final UX/architecture for channels and destinations is still in flux (Marc noted a live bug where existing experiences weren't appearing as expected in the destination-experience picker).

## Action Items

- **Zachary Yankiver (owner)**: Follow up on DPP feedback (MYOB and others) regarding changing the default visibility of design properties from public to private — surfaced this on the call and Marc agreed the team needs a follow-up conversation.
- **Marc Mueller (owner)**: Follow up internally on reconsidering default public/private behavior for design properties given repeated DPP/DPP Plus feedback.
- **Josh Lewis / Bethany (owner, not Zach)**: Work through how translations will handle static experiences whose bound collections/queries can change content without a republish event.
- **Squad One (owner, not Zach)**: Continue building management GraphQL schema support required for custom external references (~2 sprints out at time of call).
- **ExO/SDK team (owner, not Zach)**: Continue SDK work to support destinations (largely done) and sitemap generation (in progress); continue building out the channels/destinations UI ahead of design partner availability.
- General ask to all attendees (not individually owned): use the "Prod ExO Experts" Slack channel for questions and the "ExO feedback" Slack channel to report hands-on feedback as more people get access, to help prioritize near-term fixes.

## Links And Source References

- Raw transcript: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/ExO Deep Dive feat. Marc Mueller 2026-09-23 10:33(GMT-6:00).txt`
