# My website plan — Booking Confirmation

Teacher-layout revision 1. Desktop 1440 × 2234, route `/booking-confirmation`. The editable frame is on Assignment 2 – Final Desktop Screens in Airbnb (Copy). [Open the Figma frame](https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-1083).

## Content and prototype behavior

The first panel opens with the classroom confirmation message. Each accordion opens and closes in the Figma prototype. Back beside the page title leads to Listing Detail. Back to stays and the header logo go Home. The receipt and cancellation note share the same right-hand column. No real reservation or payment occurs.

The linked booking is December 12–17, 2026, one guest and five nights. Five nights at $500, less a $300 discount, plus $200 cleaning and $0 service, total $2,400. Prices, availability, reviews and lodging records are classroom demo data.

## Component usage list

This inventory comes from the revised Figma frame. Coordinates are in the desktop frame's local space. Composite sections contain editable instances of the listed kit parts.

| Section | Kit component and variant | Node | Position | Size |
|---|---|---|---|---|
| Navigation | Navigation / Type= Main Navigation | `2371:1085` | 0, 0 | 1440 × 81 |
| Callouts | Callouts / Type=Property Highlight | `2371:1089` | 190, 117 | 349 × 75 |
| Back · Listing detail | Secondary Buttons / State=Default, Size=Small, Icon=Off | `2429:4748` | 144, 138 | 29 × 48 |
| Confirmation steps | Accordion / State=Open; Secondary Buttons / State=Default, Size=Small, Icon=Off; Accordion / State=Closed | `2429:4750` | 215, 208 | 540 × 470 |
| Your booking · receipt and property note | Card / Card type= Reservation Confirmation Card; Callouts / Type=Property Highlight; Callout Icons / Type=Diamond | `2429:4776` | 835, 208 | 394 × 588 |
| Footer · inspiration and travel resources | Callouts / Type=Property Highlight; Underline Tabs / State=Default, Line=On, Icon=Off; Underline Tabs / State=Default, Line=Off, Icon=Off; Links / State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2429:3987` | 0, 1134 | 1440 × 1100 |

## New components added

None. Section containers arrange existing kit instances.

## Design token gaps

The kit has no local numeric page-spacing scale for these frame coordinates. The target is the instructor's 1440 px reference. Footer social destinations use text labels. Prototype-only variables store interaction state.

## References

[Instructor-layout design plan](../../docs/plans/pages/MontanaDesktopDesign.md) · [Rillway Cabin](https://www.recreation.gov/camping/campgrounds/234565) · [Lodge image sources](../../my-assets/images/README.md)
