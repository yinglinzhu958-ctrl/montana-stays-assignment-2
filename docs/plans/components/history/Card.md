---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=238-2378
scope_nodes: [238:2494]
facts_complete: true
open_questions: 0
---

# Home listing card

## Source and scope

The approved Montana desktop plan uses Card / Default Card in the Home gallery. On December 4, 2026, Figma MCP identified instance 2371:727 and its master 238:2494. Gallery 2429:1050 contains twelve 303 × 387 instances in four columns, with 24 px column gaps and 40 px row gaps. Gallery layout and category filtering belong to Home. This revision covers the listing presentation only. The other five master variants have different purposes and are outside this component review.

## Appearance, tokens and assets

| Element | Final-screen evidence | Implementation |
|---|---|---|
| Surface | Instance and gallery have empty fills. Home supplies opaque white. | Transparent listing on the page background token. No card border or shadow. |
| Photo | Cabin exterior, cover crop, 303 × 287 with 12 px corners | Use the original image and crop. Scale to the column using the source aspect ratio and the existing large radius token. |
| Artwork | Heart at top right, 24 × 24 with 16 px insets. Pagination artwork 49 × 6 centered 8 px above the lower edge. Star in a 16 px slot. | Use the three original Figma exports from layers 238:2496, 238:2509 and 238:2506. Preserve fills and opacity. Artwork sizes come from the source assets. |
| Title and rating | Rillway Cabin and 4.91 share the first row, 16 px below the photo. Title and price are Inter Semibold 14. Rating is Inter Regular 14. | Use the existing 14pt typography tokens and primary text role resolving to #222222. |
| Supporting copy | Entire cabin, Dec 12 - 17, then $440 night. The two secondary lines use #5E5E5E. | Use the secondary text role and Inter Regular 14. Use the 4 px spacing token in multiples of 1, 2 and 4 for gaps. |

The 303:287 media aspect ratio is source geometry. The project has no listing-specific ratio token. Use the measured ratio in the component, and the existing grid column width in the page. The prototype price agrees with the booking data: ($500 × 5 − $300) / 5 = $440 per night before cleaning.

## Nested parts

There are no descendant Figma instances in the scoped listing instance. The artwork resides inside the master. The title, supporting lines, price and rating are text layers.

## Public API and behavior

Extend the existing Card with an opt-in listing presentation and listing data (image, alt text, name, type, date label, nightly price and rating). Preserve the existing children-based Card and div ref contract. In listing mode, a supplied destination produces one native anchor covering the card inside the root. Only Rillway has a destination, /listing/rillway-cabin, mapped to detail frame 2371:947. Keep the other eleven as static listings. Figma reports no reactions on the heart, dots or other children. They have no separate keyboard stop. Use descriptive photo alt text, a meaningful link name, and an accessible rating label. Preserve visible native keyboard focus. No additional pointer-state variant is evidenced.

## Verification and review

Compare the Storybook listing against the first Home instance on the white canvas, including crop, spacing, typography, price and icon alignment. Test the actionable and static examples, keyboard focus, Enter activation and the existing default Card. Run ai:check Card, ai:verify Card, typecheck and ds:guard. Student sign-off follows implementation. Plan approval is pending.
