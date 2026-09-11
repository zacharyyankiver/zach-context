---
title: "Design Groups Brainstorm with Erin — Transcript"
date: 2026-09-11
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Erin Sandoval]
customers: []
topics: [ExO]
status: processed
confidence: medium
---

# Design Groups Brainstorm with Erin — Transcript (lightly cleaned)

Speaker turns merged from raw Zoom transcript; timestamps removed; filler/stammering
lightly trimmed for readability. Off-topic personal conversation at the end of the
call (pregnancy/hospital update) has been omitted — see raw file if needed.

---

**Zachary Yankiver:** All right, so I've been writing the requirements doc, using the
Grillby skill to make sure I've thought through everything. There's one thing I'm
still not sure how to handle — I think we need a little bit more flexibility when it
comes to a group having one token to one prop. We haven't really thought through this
use case. Say I want to do a primary button group — can it still also have multiple
sizing variants? Technically at least one-to-one, but then multiple as well — my
color primary gets assigned to all these, then once we get to font size, font weight,
size, those might be multiple options so primary can also live within small/medium/large.

**Erin Sandoval:** Yeah, that's where this whole other thing comes in, because if it
was just referencing color primary, that could just be one thing, but size could be
multi-select.

**Zachary Yankiver:** Once you get into the experience editor, if I assign my primary
group to a button, I'd still need to be able to — if I did another group that was
small/medium/large, I'd still be able to assign that too. Maybe it's side-by-side
grouping for the same component, which adds such a complex layer my brain hurts.

**Erin Sandoval:** Yeah, that's basically how Figma works. [Screen-shares Figma to
demonstrate component variants.] If I make this into a component and add a variant —
this could be small and large, same properties but different sizing (e.g. 200x80).
When you pull the component in, you get the option to switch between them.

**Zachary Yankiver:** And what does that look like if there's a primary and secondary —
do you have multiple selections?

**Erin Sandoval:** Yes, that's what these basically are. [Demonstrates: primary,
secondary, positive, small, medium combinations in Figma variant picker.]

**Zachary Yankiver:** So it seems like type, size, and state are industry standard? Or
is that just... what I'm thinking is maybe when we do a design group, we have to give
it a category — type and size at least; maybe state we don't need to get into yet.

**Erin Sandoval:** That's just for button — any component's categories differ. State is
pretty common but different per component; notification, for example, has type but not
different states. When I'm building the component I just give the variant a name — so
"state" is really just the variant name (e.g., "secondary" style).

**Zachary Yankiver:** Yeah, I understand that, but what about the subcategories — once
you've selected secondary, what size, etc.? I'm trying to think how this would work in
our grouping construction and what the end-user experience would be at the experience
orchestration level. I have a button component, and we've sold the group for
primary/secondary (or soft/hard). But what about a size preset grouping — should you be
able to assign a component to multiple groups? We wouldn't want to restrict a designer
so that when they create a button group, they can only ever pick one token per prop,
meaning the primary button could only ever be one size — that would be restrictive.
They should be able to select a primary group AND a size group, and apply both groups
to one component. At the end, users should be able to apply multiple groups to one
component, but we should differentiate them — that's why I'm asking if we need to give
them the ability to categorize this now.

**Erin Sandoval:** Yeah, I was just thinking through how we could do it.

**Zachary Yankiver:** I'm looking at your prototype now — on the "Design" panel under
card design groups, if you pick "bold," it pre-populates, and size is already
pre-populated too, but maybe that should be flexible. Maybe the answer is: it
pre-populates, but users can change one of the props to fit their need. I'm trying not
to blow up scope — maybe in your design groups you can apply multiple design groups.
Then what happens when you apply "bold" and "large" design groups under one experience?

**Erin Sandoval:** The only way I can think of it, based on what I'm used to in Figma,
is maybe it's not creating a "design group" but creating variants of one button that
you're saving. Super manual: you say color primary, then your size, save that as
"button large," then do another with primary + medium — so you end up with multiple
saved versions of the same button.

**Zachary Yankiver:** Yeah, so you'd have multiple versions of it — but then when you
apply that in the experience, I'm trying to feel out how it reconciles at the highest
level and how it feels interchangeable.

**Erin Sandoval:** I feel like there's an issue with not being able to get into the
lower levels — you need those options exposed when using a component here, which is
really what Figma's doing when I pull in a button.

**Zachary Yankiver:** But wouldn't the end-user experience want to be — [uses the
three-card selection prototype as an example] — I've got a three-card selection and I
want to apply the design group that makes the buttons primary AND the design group
that makes the button medium. How do I do that?

**Erin Sandoval:** [Demonstrates in the prototype: pulls in a card, lists options —
sets one card to secondary, one stays primary, one to positive.] There they are.

**Zachary Yankiver:** Yeah, that's the functionality we need to recreate. That seems so
complicated. Could you change that button to large too — where would that live?

**Erin Sandoval:** There's only small and medium, but yeah.

**Zachary Yankiver:** When you're building it out and creating a group for small,
medium, and large — three different groups for that button — I'd leave the props that
don't account for sizing flexible (color/font stuff), and apply the fixed rule only on
each size. We already know what happens on the colored properties for primary/secondary,
and then in the experience builder under card selection I can apply the primary group,
and then per button apply the group for primary/secondary OR the group for
small/medium/large — and apply multiple groups. The logic would be: whichever prop has
a fixed value supersedes the other values. If I go large + primary, the fixed sizing
props supersede the color props, and vice versa for primary — that's how the hierarchy
gets handled.

**Erin Sandoval:** Yeah, I think so. I mean, I don't think Figma is really doing
anything like that when you build something out.

**Zachary Yankiver:** I think that simplifies the logic a bit — in the Experience
Builder I could select primary or secondary AND large or small. One component can have
multiple groups associated with it, and you can select multiple groups. If there's ever
a conflicting token that's only assigned once on each, we throw an error, or ask which
one to use.

**Erin Sandoval:** Yes. I guess another way it could be handled is breaking out the
properties — all together in one thing right now — but maybe you create a group where...
[trails off] Never mind. [Reconsiders] We can group the props into types themselves?

**Zachary Yankiver:** But then we'd have to assume that's the lever that differentiates
the group, and I don't know if we can.

**Erin Sandoval:** Yeah, and ideally it's: you have this component, and any combination
of these things can create variations of the same component as options for someone to
use — toggle between all of these to make however many combinations (primary, small,
disabled state, with a start icon). When you start building up components you see how
many combinations exist. We need that here to enable all the combinations as options,
so when someone pulls it in they can do all those different combos.

**Zachary Yankiver:** Is it a true statement that every group will have at least one
prop that is one-to-one with a design token, or else what's the point? I'm trying to
think if there's a hard requirement that at least one prop should have a dedicated
token.

**Erin Sandoval:** I mean, coming from this... no, not necessarily.

**Zachary Yankiver:** Why not? In this scenario, you've got small and large versions of
both — so your fixed prop would be the size prop, right?

**Erin Sandoval:** Wouldn't that still be two options, small and large?

**Zachary Yankiver:** But you'd create a group for small and a separate group for
large — you wouldn't create a single "size" group. The small group has the size
properties for the small value, the large group has the large value, and for colors
the color value would be the fixed prop for those variations.

**Erin Sandoval:** Okay — so I think what you're saying is that in our world, you have
to create a design group for every single one of these variations?

**Zachary Yankiver:** Theoretically — this would be primary, this would be secondary,
and so on; each one would be a design group. [Sketches it out.] Could you have multiple
background colors as "primary," or is that a state?

**Erin Sandoval:** Sorry, that's dates confusing you — the colors are changing because
of state.

**Zachary Yankiver:** Oh, there are states. Are we going too far if we try to handle
states too?

**Erin Sandoval:** Yeah, I'm also a little fuzzy on how ExO works there. Doesn't state
just come from the code? Someone's not manually defining "here's my button disabled vs.
not."

**Zachary Yankiver:** [Pulls up demo environment/an experience preview.] I do see states
in the preview, but that's pulling from their code, I'm assuming.

**Erin Sandoval:** When someone's interacting with a button on a live site, those states
exist, but we're not doing that inside Contentful, right?

**Zachary Yankiver:** [Shows a page with buttons in preview exhibiting hover states.]
So states are predetermined by the application code — we wouldn't need to define those
variants/states ourselves, I'm assuming. I'm honestly not sure how it knows to change
state, because the button component in this design system doesn't have any prop related
to states.

**Erin Sandoval:** Ours does, actually. But you mean in ExO's component — how does it
know how to act in preview? I don't know.

**Zachary Yankiver:** I don't think it's pulling anything from the component
information to make that happen — like background color of the button on hover.

**Erin Sandoval:** Do you remember when I was freaked out thinking these things weren't
configured, and Tyler Collins said that's not true? That's what we're trying to solve
for right now. There's nothing — it's just using a combination of color and font color
on hover, and we're calling that the hover state; something is making that connection
elsewhere (likely application code).

**Zachary Yankiver:** I think that's an open question we should take back to the team —
I can dig into where the preview gets its information to know how a button should act.
There's nothing in our component data about statefulness; it has to be in the
application code.

**Erin Sandoval:** Yeah — one thing this conversation makes me want to flag: a design
persona lens (this is part of what Andrew keeps trying to get at). There's a difference
between creating a button and defining "this is primary, this is secondary, this is
positive" vs. a *theme* (like "Christmas vs. Thanksgiving"). A page would still be
designed as "I'm using my primary button," but with a theme applied on top — in that
theme, Primary Button is still Primary Button, just with a different treatment; it's
still a primary button. Putting the functionality to set up primary/secondary/tertiary
at the same level as applying themes conflates two different things in the designer's
world.

As we build this functionality, we need to think through: if I'm designing a page, I'd
still use best practices — sometimes a primary button, sometimes secondary — even if a
theme is applied on top. A rule of thumb: usually only one primary button on a page at
a time (the main desired action), with other secondary buttons. Changing the theme
doesn't change that underlying "this is my primary, these are my secondaries"
principle.

**Zachary Yankiver:** So a marketer changing the group for different components won't
know that's a "thing," but at the template level you can restrict which components can
use which grouping and set that rail there.

**Erin Sandoval:** Right — in an ideal world, if I set up a template with a hero that
has the main CTA (primary) and a three-card section using three secondary buttons, that
remains true when someone pulls in the template: hero has primary, cards have
secondary. But I can have different *themes* applied on top. As the marketer, I'm not
changing the button from primary to secondary (which would break the page's underlying
best practice) — I'm just changing colors by applying a theme, e.g., "in theme
Christmas, primary button is red," and secondary buttons are still secondary, just
different values. That's the important distinction: setting up primary vs. secondary
styling is different from "this is my primary button, but it takes different values
based on context/theme."

**Zachary Yankiver:** Oh, we just keep pulling this thread.

**Erin Sandoval:** I know — it really is two different things.

**Zachary Yankiver:** I'm torn — one side of me says we don't have to solve for
everything, let's get a valuable version out there; the other side asks whether it's
valuable if it doesn't handle these other things, and where do we draw the line?

**Erin Sandoval:** Maybe it is just: ship a version, get feedback, see how it is and
isn't meeting people's needs — even if it's not following best practices perfectly.

**Zachary Yankiver:** That's correct — that's my instinct too. It's just a matter of:
if we're going to group design groups together, and at the lowest level a button
component can be primary or secondary, we should at least offer size as well. How do
those work in parallel? We can't just...

**Erin Sandoval:** One easy (not necessarily best) route: not all of them are
single-select, but maybe some are required — like color.

**Zachary Yankiver:** That's why I was saying at least one of the props should be a
maximum of one token, or else what is the group based on? One prop should be assigned
as a standalone thing — or maybe not. The problem is once you turn on that group, what
happens? The props get pre-filled with a predetermined (but now smaller) list — e.g.,
background color can only be primary or secondary, no other option.

**Erin Sandoval:** Yeah, which...

**Zachary Yankiver:** So if a prop is predefined as a singular token, we fill it and
don't allow the change; if it has multiple options, we allow the change, but it
cascades down at each level where that group is applied — edge cases take priority at
the highest or lowest level?

**Erin Sandoval:** The way it works today is pretty limited, but maybe that's a
starting place — because if we allow multiple things (as we're trying to solve for), we
still have the problem that they're not exposed in the experience editor. If we don't
want to throw more scope at fixing that, maybe iteration one of design groups is just
applying one style to something at a time. I don't know how valuable that is, but...

**Zachary Yankiver:** Yeah, I think the solution is more that it's flexible, but in the
dropdown options under the props, instead of giving the token value (e.g.,
`color.primary`), it gives the dropdown value of what *group* it is. So for button
background color, instead of `color.primary`, it's "hard" or "soft"; for sizing it's
"small/medium/large" instead of the raw token value. That way it's clearer to the
marketer what they're selecting, using their own nomenclature.

**Erin Sandoval:** But wouldn't that just be what exists today when you go to submit?

**Zachary Yankiver:** No — [shares screen to demonstrate] — right now at this level, I
have to select one of these options to switch it up. But if "primary" were part of the
primary group instead of `color.primary`/`color.secondary`, it would just say "primary"
and "secondary," or "hard"/"soft," whatever the group name is. So for props that are
non-deterministic, it'd be a dropdown based on the other groups — but then what happens
if it's not in a group? I don't know, I have Friday brain, I can't think.

**Erin Sandoval:** Yeah, I don't know — we might have to revisit this next week.

**Zachary Yankiver:** Yeah, I'll add to my requirements doc that there's this concept
of multiple prop/token options for a prop — it shouldn't technically be strictly
one-to-one, given the state-vs-color and state-vs-variant scenarios.

**Erin Sandoval:** The only other thing I can think of — I think I said this already —
is that within a group, you create the group but then save different combinations
within it. One combination could be "primary, small" — that's one option.

**Zachary Yankiver:** That's interesting.

**Erin Sandoval:** Then when you pull it in, it would kind of be nested.

**Zachary Yankiver:** Primary-large, primary-medium, primary-small as the options?

**Erin Sandoval:** Yeah, under the umbrella of one parent group.

**Zachary Yankiver:** Yeah, that makes sense to me. I'll try to capture that in the
document somehow and we can sort through it. Let's keep things simple from a prototype
perspective for now, and if we can visualize it, work on it next week.

**Erin Sandoval:** Yeah, I'm almost done with the changes you gave feedback on — I'll
redeploy so you have the link.

**Zachary Yankiver:** I'll probably record Monday morning; whatever I record today,
nobody's going to look at it until Monday anyway.

**Zachary Yankiver:** Thank you for bouncing the idea around with me — I was struggling
on it for a minute. Appreciate it.

**Erin Sandoval:** Yeah, this stuff's really confusing, for sure.

**Zachary Yankiver:** Yeah, in theory it seemed very simple, and then we start picking
it apart — "but what about this and this?" I still think there's an initial scope
version that's reasonable; we just need to figure out what that means.

**Erin Sandoval:** Yeah — Denise was pumped on it and she's well-versed in this stuff,
so if she thought it'd still be valuable as shown, that's good.

**Zachary Yankiver:** Yeah, but she also probably hasn't thought through these edge
case scenarios yet.

**Erin Sandoval:** Yeah, true.

**Zachary Yankiver:** I think what you're talking about is the right way to go — when
creating a group, we create a variant of that group, and that becomes the dropdown
option in the Experience Editor. We'll give it some more thought.

**Erin Sandoval:** I can see that being able to be done, yeah. Cool. Alright, have a
good weekend.

**Zachary Yankiver:** You too.

*(Remainder of call was off-topic personal conversation, omitted.)*
