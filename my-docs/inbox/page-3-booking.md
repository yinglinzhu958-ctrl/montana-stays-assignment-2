# My website plan — Booking Confirmation

Assignment 2 – Final Desktop Screens, 1440 × 1035 desktop. Proposed route `/booking-confirmation`. [Open the Figma frame](https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-1083).

The white confirmation screen groups the demo status and trip dates on the left. The kit receipt with the cabin thumbnail and USD charges sits on the right.

## Component Usage List

| Section or content | Airbnb UI Kit component | Source variant | Instance | Position and size (px) |
|---|---|---|---|---|
| Type= Main Navigation | Navigation | Type= Main Navigation | `2371:1085` | (0, 0), 1440 × 81 |
| Booking confirmation | Callouts | Type=Property Highlight | `2371:1089` | (191, 125), 349 × 90 |
| Demo complete | Callouts | Type=Property Highlight | `2371:1086` | (215, 239), 485 × 107 |
| $500 × 5 nights | Card | Card type= Reservation Confirmation Card | `2371:1084` | (748, 239), 477 × 509 |
| Your trip | Callouts | Type=Property Highlight | `2371:1088` | (215, 383), 485 × 124 |
| Back to stays | Secondary Buttons | State=Default, Size=Small, Icon=Off | `2371:1087` | (215, 553), 133 × 48 |
| Explore Montana | Callouts | Type=Property Highlight | `2377:2667` | (80, 894), 300 × 27 |
| Plan your stay | Callouts | Type=Property Highlight | `2377:2671` | (570, 894), 300 × 27 |
| Guest resources | Callouts | Type=Property Highlight | `2377:2675` | (1060, 894), 300 × 27 |
| Browse cabin stays | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2668` | (80, 937), 132 × 17 |
| Rillway Cabin visitor guide | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2672` | (570, 937), 178 × 17 |
| Airbnb Help Center | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2676` | (1060, 937), 130 × 17 |
| View Rillway Cabin | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2669` | (80, 970), 128 × 17 |
| Montana cabins on Airbnb | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2673` | (570, 970), 178 × 17 |
| Recreation.gov | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2677` | (1060, 970), 103 × 17 |

## Visible copy

- **Navigation** · Become a Host
- **Callouts** · Booking confirmation · Rillway Cabin · Townsend, Montana
- **Callouts** · Demo complete · This is a classroom booking preview. No reservation was made and no payment was taken.
- **Card** · $500 × 5 nights · Total (USD) · $2,400 · Long stay discount · Cleaning fee · Service fee · $2,500 · -$300 · $200 · $0 · Price details · 5 nights · 1 guest · 4.91 · (110 reviews) · Superhost · Rillway Cabin · Entire cabin
- **Callouts** · Your trip · Check-in · Sat, Dec 12, 2026 · Checkout · Thu, Dec 17, 2026 · 5 nights · 1 guest
- **Secondary Buttons** · Back to stays
- **Callouts** · Explore Montana
- **Callouts** · Plan your stay
- **Callouts** · Guest resources
- **Links** · Browse cabin stays
- **Links** · Rillway Cabin visitor guide
- **Links** · Airbnb Help Center
- **Links** · View Rillway Cabin
- **Links** · Montana cabins on Airbnb
- **Links** · Recreation.gov

## Prototype behavior

Back to stays and the logo return Home. Demo complete explains that no reservation was made and no payment was taken.

Five nights at $500 give a $2,500 subtotal. The $300 discount reduces the nightly price to $440. Adding $200 cleaning and $0 service gives $2,400.

The footer links lead to the two browse screens and four external travel resources. A same-screen link scrolls to its corresponding section.

## New Components Added

None. The screen uses existing Kit instances.

## Design Token Gaps

The file exposes no local numeric variables for page spacing. The layout measurements above document the frame reference. Instance styles and source paints supply the visual treatments.

## Content sources

[Rillway Cabin](https://www.recreation.gov/camping/campgrounds/234565). Dates, prices and review figures are classroom demo data.