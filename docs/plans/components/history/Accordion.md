---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=208-3237
scope_nodes: [208:3235, 208:3236]
facts_complete: true
open_questions: 0
---

# Booking confirmation accordion

## Source and scope

On December 4, 2026, Figma MCP identified the Open (208:3236) and Closed (208:3235) masters in Airbnb (Copy). Their dimensions are 628 × 243 and 628 × 51. The final screen uses 490 px wide instances inside 540 px wide bordered frames. The desktop group 2429:4750 is initially 470 px high. Measure the finished story against the final-screen instances with their overridden copy.

## Roles and public API

Extend the existing Accordion with an opt-in booking presentation. Use its items, defaultOpen, independent toggles, heading buttons, expanded state, labelled regions and keyboard navigation. Each header toggles its own panel, so opening one leaves the others in their current states. Keyboard focus stays on the triggering header. Keep the booking action in the first item's content slot, outside the header button. The Figma Back to stays action is a sibling Secondary Buttons instance (2371:1087) whose visibility follows the first panel. The final page will supply that independently reviewed action through the slot. This Accordion review covers the kit disclosure, its three copy overrides and the panel containers.

## States, content and assets

| Title | Initially | Source for the expanded copy |
|---|---|---|
| 1. Booking confirmed | Expanded on load | 2429:4752. Rillway Cabin in Townsend, December 12–17, 2026, five nights, one guest and the classroom disclaimer. |
| 2. Trip details | Closed | 2432:1579. Check-in December 12, checkout December 17, five nights, one guest and $2,400 USD total. |
| 3. Before you go | Closed | 2432:1591. Bring drinking water, bedding and propane. The cabin has no electricity or running water. |

Use the exact English text and line breaks from the instances. Both masters use the same unrotated 16 × 16 down chevron. The exported path is M2.66666 6L7.99999 11.3333L13.3333 6 with rounded joins and caps and 1.77778 stroke. Disclosure is expressed by the content and aria-expanded.

## Nested parts

Both Accordion masters contain text and vector geometry with zero nested component instances. Secondary Buttons belongs to the page composition.

## Tokens and gaps

Use the 18pt semibold Inter heading tokens with primary text #222222, and 16pt regular Inter with muted text #717171. The transparent kit instances sit on the white page. The panel shell has a 1 px #DDDDDD border, 16 px radius and 24 px padding. The panels are separated by 20 px. Open headers add 24 px above the title, with a 16 px gap before the copy. Use the exact border, typography and spacing roles. There is no 16 px named radius in the generated sheet. Use four units of the existing 4 px scale for this measured radius.

## Verification

Render the three items on a white Storybook canvas. Verify the initial open/closed states, opening and closing in either order, independent visibility, source chevron direction, border and text alignment. Check mouse, Tab, Enter, Space, focus retention and hidden content. Run ai:check Accordion, ai:verify Accordion, typecheck and ds:guard, followed by student review.
