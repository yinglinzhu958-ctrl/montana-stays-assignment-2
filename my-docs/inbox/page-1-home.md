# My website plan — Home

Teacher-layout revision 1. Desktop 1440 × 3367, route `/`. The editable frame is on Assignment 2 – Final Desktop Screens in Airbnb (Copy). [Open the Figma frame](https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-726).

## Content and prototype behavior

The hero reads “Start your trip to Montana”. Four past stays are in a horizontal scrolling strip. All stays shows 12. Cabins shows Rillway, Ninko, Schnaus, Kenck and Miller. Fire lookouts shows Garnet Mountain, Mission and Big Creek Baldy. Lodges shows Lake McDonald, Many Glacier, Cedar Hall and Ptarmigan Trail. Figma uses editable category variables to change selected chip paint and listing visibility. The Tag Stay Filters story uses the same 12 records. The first card opens Listing Detail.

The linked booking is December 12–17, 2026, one guest and five nights. Five nights at $500, less a $300 discount, plus $200 cleaning and $0 service, total $2,400. Prices, availability, reviews and lodging records are classroom demo data.

## Component usage list

This inventory comes from the revised Figma frame. Coordinates are in the desktop frame's local space. Composite sections contain editable instances of the listed kit parts.

| Section | Kit component and variant | Node | Position | Size |
|---|---|---|---|---|
| Navigation | Navigation / Type= Main Navigation | `2371:728` | 0, 0 | 1440 × 81 |
| Montana hero photo | Card / Card type= Default Card | `2371:737` | 0, 81 | 1440 × 426 |
| Callouts | Callouts / Type=Property Highlight | `2371:738` | 56, 132 | 750 × 87 |
| Explore Montana · services | Callout Icons / Type=Diamond; Callouts / Type=Property Highlight; Property Type Options / Type=house; Property Type Options / Type=Hotel; Callout Icons / Type=Clock; Callout Icons / Type=Tags | `2429:945` | 80, 236 | 666 × 100 |
| Navigation | Navigation / Type= Expanded Stays Navigation | `2371:739` | 80, 363 | 1280 × 64 |
| Your reservations · horizontal scroll | Callouts / Type=Property Highlight; Card / Card type= Default Card | `2432:3230` | 80, 585 | 1360 × 164 |
| Callouts | Callouts / Type=Property Highlight | `2371:740` | 56, 805 | 349 × 75 |
| Stay categories | Chips / State=Selected; Chips / State=Default | `2429:1047` | 80, 884 | 440 × 40 |
| Stay gallery · 12 listings | Card / Card type= Default Card | `2429:1050` | 78, 945 | 1284 × 1241 |
| Footer · inspiration and travel resources | Callouts / Type=Property Highlight; Underline Tabs / State=Default, Line=On, Icon=Off; Underline Tabs / State=Default, Line=Off, Icon=Off; Links / State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2429:3251` | 0, 2267 | 1440 × 1100 |

## New components added

None. Section containers arrange existing kit instances.

## Design token gaps

The kit has no local numeric page-spacing scale for these frame coordinates. The target is the instructor's 1440 px reference. Footer social destinations use text labels. Prototype-only variables store interaction state.

## References

[Instructor-layout design plan](../../docs/plans/pages/MontanaDesktopDesign.md) · [Rillway Cabin](https://www.recreation.gov/camping/campgrounds/234565) · [Lodge image sources](../../my-assets/images/README.md)
