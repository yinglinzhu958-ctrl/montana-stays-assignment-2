---
kind: component
component: Tag
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=234-2568
scope_nodes: [234:2567, 234:2564]
facts_complete: true
open_questions: 0
---

# Tag — Assignment 2 – Final Desktop Screens

## Role and source

Assignment 2 – Final Desktop Screens uses static category labels on Home and informational amenity labels on Listing Detail. Main instances are All stays (2371:741), Cabins (2371:742), and Propane stove (2371:961). All three have no Figma prototype reaction. This revision proposes keeping them informational in the course demo. The design-system workflow R01–R09 applies.

## Source variants and tokens

| Variant | Node | Exact treatment |
|---|---|---|
| Default | 234:2567 | Near-black #222222 fill, white label, 1 px #DDDDDD stroke |
| Selected | 234:2564 | White fill and stroke, near-black #222222 label |

Both masters are 59 × 40, radius 50, with centered Inter Regular 14. The page overrides widths to fit the content. The All stays, Cabins and Propane stove instances measure 84, 74 and 123 px, with the text starting 14 px from the left. Use separate source-backed layout tokens for instance fit and master sizing. Use the approved text, bg and border paint roles, keeping the original Figma binding on the dark fills.

## Public API and implementation

Extend the existing Tag in src/components/Tag with an optional Airbnb chip appearance and selected boolean. The existing neutral/brand, size, icon and dismiss behavior remain available to their existing callers. In the Airbnb display treatment, show only the supplied text as a span. A selected value is persistent content state. The scoped story does not simulate hover or click. The kit also has Hover, Pressed and Focus for interactive chips. Those variants are outside the static usage on the final desktop screens. No disabled chip variant was present in this source set.

## Nested parts

The two scoped masters each contain a text layer and no nested instances. No new icon, component, or event handler is required.

## Q&A and verification

Decision to approve: Home categories and Detail amenities display their source states. If filtering is wanted, revise this plan before implementing interactive controls. Compare both source variants and three actual page labels, check type/color/fit, and ensure static labels do not receive Tab focus. Run ai:check Tag and ai:verify Tag, then request student review.
