# My website plan — Listing Detail

Teacher-layout revision 1. Desktop 1440 × 3601, route `/listing/rillway-cabin`. The editable frame is on Assignment 2 – Final Desktop Screens in Airbnb (Copy). [Open the Figma frame](https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-947).

## Content and prototype behavior

Rillway Cabin has one bunk room with three sets of bunk beds. The gallery has one lead image plus four secondary views. The two sleep cards illustrate the same room. Save toggles the local wishlist state. Reserve opens Booking Confirmation. The header logo goes Home. Share, Show all photos and the description disclosure are presentation controls in the desktop reference.

The linked booking is December 12–17, 2026, one guest and five nights. Five nights at $500, less a $300 discount, plus $200 cleaning and $0 service, total $2,400. Prices, availability, reviews and lodging records are classroom demo data.

## Component usage list

This inventory comes from the revised Figma frame. Coordinates are in the desktop frame's local space. Composite sections contain editable instances of the listed kit parts.

| Section | Kit component and variant | Node | Position | Size |
|---|---|---|---|---|
| Header · Main Navigation | Navigation / Type= Main Navigation | `2371:949` | 0, 0 | 1440 × 81 |
| Rillway Cabin · Property Highlight | Callouts / Type=Property Highlight | `2371:955` | 56, 98 | 349 × 75 |
| Share and save | Secondary Buttons / State=Default, Size=Small, Icon=Off | `2429:4431` | 1205, 124 | 108 × 20 |
| Photo gallery · five views of Rillway Cabin | Card / Card type= Default Card | `2375:731` | 80, 187 | 1280 × 568 |
| Show all photos | Secondary Buttons / State=Default, Size=Small, Icon=Off | `2429:4436` | 1177, 686 | 148 × 48 |
| About this stay · Property Highlight | Callouts / Type=Property Highlight | `2371:951` | 136, 831 | 640 × 107 |
| Booking · Reservation Card | Card / Card type= Reservation Card | `2371:948` | 907, 835 | 373 × 532 |
| Guest favourite · stay rating | Callout Icons / Type=Diamond; Callouts / Type=Property Highlight | `2429:4443` | 160, 947 | 614 × 91 |
| Cabin highlights and host | Callout Icons / Type=Diamond; Callouts / Type=Property Highlight; Property Type Options / Type=house; Callout Icons / Type=Tags; Callout Icons / Type=Clock; Property Type Options / Type=Guesthouse | `2429:4482` | 160, 1063 | 620 × 280 |
| About Rillway Cabin | Callouts / Type=Property Highlight; Secondary Buttons / State=Default, Size=Small, Icon=Off | `2429:4622` | 160, 1496 | 652 × 241 |
| Where you’ll sleep · Property Highlight | Callouts / Type=Property Highlight | `2371:956` | 136, 1864 | 349 × 75 |
| Bunk room · Sleep Card | Card / Card type= Sleep Card | `2371:958` | 160, 1942 | 319 × 268 |
| Bunk arrangement · Sleep Card | Card / Card type= Sleep Card | `2429:4654` | 492, 1942 | 319 × 268 |
| Footer · inspiration and travel resources | Callouts / Type=Property Highlight; Underline Tabs / State=Default, Line=On, Icon=Off; Underline Tabs / State=Default, Line=Off, Icon=Off; Links / State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2429:3876` | 0, 2501 | 1440 × 1100 |

## New components added

None. Section containers arrange existing kit instances.

## Design token gaps

The kit has no local numeric page-spacing scale for these frame coordinates. The target is the instructor's 1440 px reference. Footer social destinations use text labels. Prototype-only variables store interaction state.

## References

[Instructor-layout design plan](../../docs/plans/pages/MontanaDesktopDesign.md) · [Rillway Cabin](https://www.recreation.gov/camping/campgrounds/234565) · [Lodge image sources](../../my-assets/images/README.md)
