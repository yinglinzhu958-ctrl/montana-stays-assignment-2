---
kind: component
component: RadioButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=213-1944
scope_nodes: [157:2614, 157:2619, 157:2633, 157:2711, 157:2718, 213:1527]
facts_complete: true
open_questions: 0
---

# RadioButton — Home stay filters on white

## Source and student decision

The student chose the existing Airbnb labeled radio appearance after reviewing focus example 213:1933. Component workflow v1.0 R01–R09 and design-system spec v1.1 apply. Figma's Radio Button master 213:1944 supplies the interactive control. Its six variants were inspected in Airbnb (Copy). The label layout comes from Radio Buttons with Labels 213:1943, Medium with Subtext off.

## Source states

| Event | Unchecked | Checked |
|---|---|---|
| Default | 157:2614, white with a 1 px #DDDDDD edge | 157:2718, #222222 with a centered 8 px white dot |
| Hover | 157:2619, edge changes to #222222 | 213:1527, same paints as checked default |
| Keyboard focus | 157:2633, dark inner edge plus dark outer ring | 157:2711, checked dot plus dark outer ring |

The control diameter is 24 px. Focus adds a 2 px dark outline with a 2 px white gap, for an overall diameter of 32 px. The label uses Inter Regular 16 and a 12 px gap. The source control master contains ellipses and a group, with no nested component instances or icon assets. The labeled variants instantiate the same Radio Button and add a text layer.

## Existing component and tokens

Extend src/components/RadioButton via an opt-in Airbnb appearance. Use the existing native input, label and controlled group API (items, selected and onSelectedChange). Scope the kit styles to the new appearance. Use existing background, text and border paints for white, #222222 and #DDDDDD, the body-copy-16pt-regular typography tokens, spacing scale and border-width tokens. Show checked, hover and focus using native input state and CSS. Support hovering and clicking the associated label. Keep a stable layout when focus moves.

## Figma and website scope

Place three instances of Radio Buttons with Labels on the white Home frame 2371:726 in Airbnb (Copy), using its existing filter labels and reading order. Default selection is All stays. These instances belong only to the Home row. Detail's static amenity Tag has a separate review. The live filter uses the existing eight Montana records and preserves the original order on reset.

## Verification and review

Use a white Storybook canvas. Verify one checked option, label clicks, visible hover and keyboard focus, arrow-key navigation within the group, and Tab moving out of it. Check the identities and counts for All stays (8), Cabins (5, including Miller Cabin) and More stays (3 lookouts), then reset to eight. Verify the saved Figma instances, labels and default selection. Run ai:check RadioButton, ai:verify RadioButton, typecheck and ds:guard. Student sign-off precedes website assembly.
