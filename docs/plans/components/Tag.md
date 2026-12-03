---
kind: component
component: Tag
revision: 5
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=234-2568
scope_nodes: [234:2567, 234:2564, 234:2565, 234:2566, 234:2563]
facts_complete: true
open_questions: 0
---

# Tag — Assignment 2 – Final Desktop Screens

## Role and source

Assignment 2 – Final Desktop Screens uses static category labels on Home and informational amenity labels on Listing Detail. Main instances are All stays (2371:741), Cabins (2371:742), and Propane stove (2371:961). All three have no Figma prototype reaction. The student requested live filtering when Cabins is activated. The website will add this interaction to the existing Figma appearance. Detail amenities remain informational. The design-system workflow R01–R09 applies.

## Source variants and tokens

### Revision 5: Home filter colors from the instructor's example

The instructor's Home example (testing Airbnb UI Kit, frame 389:2752) identifies Hotels as selected. The student's screenshot of Stay in Seoul shows a dark selected pill with white text and white unselected pills with dark text and a thin light-gray edge. The student requested the same two resting appearances for the three Montana filters. The screenshot establishes appearance; the instructor file's variable bindings and interactive variants could not be inspected. The original kit measurements below describe the student's copy. For the Home filters, the following mappings supersede its two resting paint combinations.

| Home filter | Fill | Label | Stroke |
|---|---|---|---|
| Selected | Existing near-black text token | Existing white page token | Near-black, continuous with the fill |
| Unselected | Existing white page token | Existing near-black text token | Existing default border token, 1 px |

Use the original three Chips instances on Home in Airbnb (Copy) and bind their instance paints. Apply the two resting combinations to the existing Storybook filter appearance. Preserve the Home positions, kit geometry, Detail amenity styling and the real 8/5/3/8 listing behavior. Keep the copy's source hover, pressed and keyboard-focus treatments when those states are active; the screenshot provides no evidence to replace them. Mouse-out and blur must restore the correct persistent selection. The earlier white-on-white focus-ring review remains an open visual issue independently of the resting colors. Verify both resting states after a label click, keyboard activation and reset, and ask for student review.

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
