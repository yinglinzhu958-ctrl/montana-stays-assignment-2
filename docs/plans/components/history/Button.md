---
kind: component
component: Button
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=238-2188
scope_nodes: [238:2223, 238:2225, 238:2227, 238:2253]
facts_complete: true
open_questions: 0
---

# Back to stays in the desktop booking confirmation

## Revision 2

Figma MCP on December 4, 2026 identified instance 2371:1087 inside the first confirmation panel. Its source is Secondary Buttons, Small, Icon Off. Click navigates to Home frame 2371:726. Visibility follows the same variable as the expanded confirmation content. Add the matching presentation to the existing Button link API. The page destination is /. Use the Home design preview in the standalone Storybook exercise. Include the action inside the expanded Booking confirmed content slot with 12 px separation. The other two panels have no such action.

| State | Master | Rendering contract |
|---|---|---|
| Default | 238:2223 | Instance 133 × 48. Center white Inter Semibold 13 on #222222, vertical padding 16, horizontal padding 24, radius 8. |
| Hover and pressed | 238:2225 and 238:2227 | The measured text, fill, size, border and radius match default. |
| Keyboard focus | 238:2253 | The master wraps the button with a 4 px dark surround of radius 12 and a 2 px #D3D3D3 stroke on the inner button. Apply via focus-visible without shifting adjacent content. |

Use the kit's primary text and white page color bindings, the existing strong border role, Inter 13 semibold tokens, 4 px spacing unit, medium/large radii and thick border token. The states have no nested instances or icons. Test Tab and Enter, pointer activation, hiding the action when the first panel closes and returning it to tab order on expansion. Verify Reserve as a regression case. Run ai:check Button, ai:verify Button, the booking accordion interaction checks, typecheck and ds:guard. The student's terminal review will record the new Button scope.

## Revision 1 reference · Reserve

## Source and proposed mapping

On December 4, 2026 the live detail instance I2371:948;238:2418 pointed to the kit set named `gradient`. Its default master is 72:1400 and its hover master is 72:1401. The instance is 325 × 51 inside the 373 px reservation card. It displays Reserve in white Inter Regular 16. Both masters measure 97 × 48 and use the sample label Choose in SF Pro. Implement the instance typography and size. Use the master fills and hover transition.

Proposed code mapping for student approval: extend the existing Button with an opt-in reservation presentation that accepts a destination and renders a native anchor. Keep existing button callers, refs and native button behavior compatible. The final screen prototype's ON_CLICK navigates to frame 2371:1083. Page assembly will supply /booking-confirmation. The standalone story will link to the local Booking Confirmation design preview so the student can exercise navigation before page assembly.

## States and tokens

| State or layer | Measured treatment | Implementation contract |
|---|---|---|
| Default | Radial gradient, stops #D33753, #D13660, #C72D65 at 0%, 52.835%, 100% | Import the original gradient geometry and stops through the token pipeline. |
| Hover | Same geometry, stops #D43851, #DD4057, #E4455C | Pointer hover dissolves to the second fill over 300 ms with ease-out. Respect reduced motion. |
| Label | Centered Inter Regular 16, opaque white | Use existing Inter Regular 16 typography and the white on-primary role. |
| Box | 24 px horizontal padding, 16 px vertical padding, 8 px radius | Use spacing ×6, spacing ×4 and radius-md. Fill the available reservation-card content width. |
| Keyboard | This is one navigable destination. The set contains default and hover variants. | Use visible native keyboard focus. Tab focuses Reserve and Enter follows its href. |

The gradient pair and exact duration are absent from the generated token sheet. Import the source fills and record the 300 ms ease-out motion in token inputs before regenerating. The reservation panel's elevation belongs to its parent. The button has no icon or nested component instances.

## Verification and review

Compare the rendered CTA on the white reservation-panel background to the 325 × 51 instance. Verify label, typography, corners, gradient direction, real pointer hover and reset, native keyboard focus, and a single activation leading to the booking preview. Run ai:check Button, ai:verify Button, typecheck and ds:guard. Inspect existing stories before requesting the student's review. The plan is awaiting approval.
