---
kind: component
components: [Card, Text, Button, Accordion, StayGallery, Footer]
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2365-3002
facts_complete: true
open_questions: 0
---

# Complete the Montana desktop sections

## Scope and evidence

The approved three-page composition has real routes, listing cards, the photo gallery, booking disclosure and the Reserve destination. Comparison at 1440 px shows specific remaining differences. This revision provides the kit presentations and public composition points to finish them. Use only Airbnb (Copy), page 2365:3002. Apply R01–R09 and P01–P12.

| Existing part or composition | Figma evidence | Proposed implementation |
|---|---|---|
| Card | Reservation Card master 238:2383, instance 2371:948 at 373 × 532. Confirmation Card master 238:2420, scaled instance 2371:1084. Sleep Card master 238:2379, two final 319 × 268 instances. Home reservation strip 2432:3230. | Add opt-in reservation, receipt, sleep and compact past-stay presentations to the existing Card. Pass property, trip, breakdown and photo data from the page. Place the existing Reserve link in the reservation action slot. Reproduce the receipt thumbnail, date/guest rows, cancellation and price lines. Preserve the listing API. |
| Text | Home title 2371:738, detail titles 2371:955 and 2371:951, highlights 2429:4482, service captions 2429:945. | Add the confirmed Inter title and label presets and the white-on-photo tone. The hero title is Inter Semibold 32. The stay heading is Inter Semibold 22. Read precise typography from each text layer. Use sourced layout/typography tokens for missing values. |
| Button | Share and Save 2429:4431, photo caption 2429:4436, confirmation back link 2429:4748. | Represent the original small secondary text treatment. Save is a native toggle tied to local page state. Preserve the kit's selected appearance and accessible pressed state. Only controls with a documented action are keyboard stops. The back link leads to the listing. |
| Accordion | Confirmation group 2429:4750 and Back to stays instance 2371:1087. | Add an optional content-item ID to place its existing children slot inside the matching expanded panel. Supply the already reviewed Button as the page's child. Collapsing the panel removes the return link from the tab order. Retain the default slot behavior for existing callers. |
| StayGallery | Chips 2429:1047 and listing group 2429:1050. The starter page validator rejects runtime changes to finite reviewed props, including Tag.selected. | Compose the reviewed Tag and Card instances in one data-driven catalog section. Accept options and listing data as public inputs. Keep selection in the section, render just the matching records, and preserve the same focused filter button. Use the existing controls, listing layout and exact Figma gutter values. |
| Footer | Home footer 2429:3251, repeated at 2429:3876 and 2429:3987. | Compose a shared footer surface with the kit's neutral background, eight original tab treatments, destination grid, three columns of reviewed Link labels, and legal row. Use the exact visible copy and display-only behavior of the source. |

The hero services reuse the six exported original icon assets, including the rose diamond, clock and tags. Align each icon over its label. Use the actual source tile surface and spacing. Align the detail's five highlights, two sleep cards and pricing sidebar to the source grid. No master in Figma changes.

## Verification

Review additions together on real section canvases. Check all 12 listing records and category counts 12/5/3/4 with mouse and keyboard, Save twice, the $2,400 breakdown on both routes, the booking return link open and collapsed, and the original callers' examples. Run component, story render, type and token checks. After student review of any changed scope, update the page manifest, render all routes at 1440 px and compare with the original three frames.

This revision is pending the student's decision. Its approval does not record a student review.
