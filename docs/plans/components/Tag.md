---
kind: component
component: Tag
revision: 4
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=234-2568
scope_nodes: [234:2567, 234:2564, 234:2565, 234:2566, 234:2563]
facts_complete: true
open_questions: 0
---

# Tag — Assignment 2 – Final Desktop Screens

## Revision 4 white-surface design decision

On December 4 the student checked CabinFilter, SelectedFilter and CabinAmenity. The saved review of revision 2 records a visible press effect and successful Tab/Enter filtering from eight stays to five. The white hover edge and keyboard ring were difficult to see against the white Home surface. The review is preserved in Git at e73729f.

The student chose to keep the white Home surface. This supersedes the proposed dark backing in revision 3. In the inspected Chips set 234:2568, the five states share a single presentation, with a white focus ring. The kit's Underline Tabs 229:2214 have a dark focus outline but use #B0B0B0 label text on hover. Pill Tabs 237:2219 is a fixed two-option composition. Map Chips 234:2560 has no focus variant.

Proposed alternative for the single-choice Home filter: use three instances of Radio Buttons with Labels 213:1943, medium, subtext off. Its checked and unchecked examples have near-black labels on white. The unchecked control gains a near-black edge on hover (213:1941). Its focus states show a two-pixel near-black outline (213:1933 and 213:1931). Use the existing kit variation for each state. Native radio-group behavior is Tab to enter, then arrow keys to switch the selected category. Preserve the existing result data and keep informational amenity chips on Detail. If chosen, map the Home control to the project's Radio component with its own source and plan, and sign off the static Tag separately.

Q1 closed. After inspecting the linked focus variant, the student chose the labeled radio appearance ("喜欢"). The Home filter now belongs to the RadioButton plan. The accessible native radio implementation, Home frame update and new human review follow approval of that plan. On Detail, CabinAmenity remains a static Tag and requires its own scoped review.

## Revision 2 baseline for the original chips and listing data

Assignment 2 – Final Desktop Screens uses static category labels on Home and informational amenity labels on Listing Detail. Main instances are All stays (2371:741), Cabins (2371:742), and Propane stove (2371:961). All three have no Figma prototype reaction. The student requested live filtering when Cabins is activated. The website will add this interaction to the existing Figma appearance. Detail amenities remain informational. The design-system workflow R01–R09 applies.

## Source variants and tokens

| Variant | Node | Exact treatment |
|---|---|---|
| Default | 234:2567 | Near-black #222222 fill, white label, 1 px #DDDDDD stroke |
| Selected | 234:2564 | White fill and stroke, near-black #222222 label |

Hover (234:2565) has a dark fill and a white edge. Pressed (234:2566) scales the 59 × 40 source chip to approximately 53 × 36. Focus (234:2563) has a 65 × 46 outer treatment. Use the original focus artwork and geometry when implementing and comparing the actual keyboard state.

Default and Selected masters are 59 × 40, radius 50, with centered Inter Regular 14. The page overrides widths to fit the content. The All stays, Cabins and Propane stove instances measure 84, 74 and 123 px, with the text starting 14 px from the left. Use separate source-backed layout tokens for instance fit and master sizing. Use the approved text, bg and border paint roles, keeping the original Figma binding on the dark fills.

## Public API and implementation

Extend the existing Tag with the kit chip appearance. Home filter chips contain a native button with a controlled selected value (aria-pressed) and an activation callback. Tab reaches each control. Enter, Space and pointer activation select one category. Hover, pressed and focus visuals use the corresponding source variants and CSS pseudo-classes. Keep focus on the activated control while the list changes. Keep the existing Tag root/ref and existing dismissible API intact. Detail amenity labels use the static presentation. The kit defines no disabled chip visual.

## Home integration proposal

Use explicit listing types in the mock data. The page owns the active filter. The Tag emits the user's selection. Preserve the order from the Figma unfiltered browse view.

| Filter | Results |
|---|---|
| All stays (initial or reset) | All eight listings in the original two sections. |
| Cabins | Rillway Cabin, Ninko Cabin, Schnaus Cabin, Kenck Cabin and Miller Cabin. Reflow the five cards into one grid and retain the Rillway detail link. |
| More stays (proposal) | The three remaining fire lookouts: Garnet Mountain Lookout, Mission Lookout and Big Creek Baldy Lookout. |

Changing filters updates the visible cards immediately on the same page. Selecting the current filter again is idempotent. The screenshot and existing Figma prototype document the initial All stays view. Production page wiring follows component sign-off.

## Nested parts

The sourced chip variants use text and shape layers. No new icon is needed.

## Q&A and verification

The student explicitly requested the Cabins filter. The All stays reset and More stays mapping are proposed for revision approval. Verify result identities and counts 8 → 5 → 3 → 8, include Miller Cabin from the second Figma row, check single selection with mouse and keyboard, and confirm amenities remain outside the Tab sequence. Exercise this behavior in a Storybook example before page assembly. Run ai:check Tag and ai:verify Tag and request student visual sign-off.
