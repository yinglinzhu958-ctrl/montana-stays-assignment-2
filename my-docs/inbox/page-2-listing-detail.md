# My website plan — Listing Detail

Assignment 2 – Final Desktop Screens, 1440 × 2030 desktop. Proposed route `/listing/rillway-cabin`. [Open the Figma frame](https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2371-947).

The title leads into a 1280 × 568 five-image gallery. Cabin capacity, setting, amenities, preparation and sleeping arrangements form a left reading column beside the reservation card.

## Component Usage List

| Section or content | Airbnb UI Kit component | Source variant | Instance | Position and size (px) |
|---|---|---|---|---|
| Type= Main Navigation | Navigation | Type= Main Navigation | `2371:949` | (0, 0), 1440 × 81 |
| Rillway Cabin | Callouts | Type=Property Highlight | `2371:955` | (56, 101), 349 × 75 |
| Rillway Cabin — exterior | Card | Card type= Default Card | `2371:950` | (80, 187), 640 × 568 |
| Rillway Cabin — from road | Card | Card type= Default Card | `2371:959` | (728, 187), 312 × 280 |
| Rillway Cabin — bunk beds | Card | Card type= Default Card | `2371:953` | (1048, 187), 312 × 280 |
| Rillway Cabin — side | Card | Card type= Default Card | `2371:960` | (728, 475), 312 × 280 |
| Rillway Cabin — fireplace | Card | Card type= Default Card | `2371:954` | (1048, 475), 312 × 280 |
| Entire cabin in Townsend, Montana | Callouts | Type=Property Highlight | `2371:951` | (136, 821), 640 × 107 |
| You won’t be charged yet | Card | Card type= Reservation Card | `2371:948` | (907, 834), 373 × 532 |
| Beside Deep Creek | Callouts | Type=Property Highlight | `2377:2616` | (136, 956), 640 × 107 |
| What this place offers | Callouts | Type=Property Highlight | `2371:952` | (136, 1091), 640 × 90 |
| Propane stove | Chips | State=Default | `2371:961` | (160, 1189), 123 × 40 |
| Fireplace | Chips | State=Default | `2371:962` | (291, 1189), 89 × 40 |
| Vault toilet | Chips | State=Default | `2371:963` | (388, 1189), 99 × 40 |
| Before you go | Callouts | Type=Property Highlight | `2371:957` | (136, 1283), 640 × 107 |
| Where you’ll sleep | Callouts | Type=Property Highlight | `2371:956` | (136, 1418), 349 × 75 |
| 3 sets of bunk beds | Card | Card type= Sleep Card | `2371:958` | (160, 1501), 319 × 268 |
| Explore Montana | Callouts | Type=Property Highlight | `2377:2654` | (80, 1889), 300 × 27 |
| Plan your stay | Callouts | Type=Property Highlight | `2377:2658` | (570, 1889), 300 × 27 |
| Guest resources | Callouts | Type=Property Highlight | `2377:2662` | (1060, 1889), 300 × 27 |
| Browse cabin stays | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2655` | (80, 1932), 132 × 17 |
| Rillway Cabin visitor guide | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2659` | (570, 1932), 178 × 17 |
| Airbnb Help Center | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2663` | (1060, 1932), 130 × 17 |
| View Rillway Cabin | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2656` | (80, 1965), 128 × 17 |
| Montana cabins on Airbnb | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2660` | (570, 1965), 178 × 17 |
| Recreation.gov | Links | State=Default, Size=Medium, Type=Subtle Link, Icon=Off | `2377:2664` | (1060, 1965), 103 × 17 |

## Visible copy

- **Navigation** · Anywhere · Any week · Add guests · Become a Host
- **Callouts** · Rillway Cabin
- **Callouts** · Entire cabin in Townsend, Montana · Up to 6 guests · 1 bunk room · 3 sets of bunk beds · ★ 4.91 · 110 reviews
- **Card** · You won’t be charged yet · $500 × 5 nights · Long stay discount · Cleaning fee · Service fee · Total before taxes · $2,500 · -$300 · $200 · $0 · $2,400 · $500 · $440 · night · 4.91 · 110 reviews · 1 guest · 12/12/2026 · 12/17/2026 · GUESTS · CHECK-IN · CHECKOUT · Reserve
- **Callouts** · Beside Deep Creek · Stay in a rustic log cabin in Helena–Lewis and Clark National Forest. A fireplace insert warms the cabin.
- **Callouts** · What this place offers · No electricity or running water.
- **Chips** · Propane stove
- **Chips** · Fireplace
- **Chips** · Vault toilet
- **Callouts** · Before you go · Bring drinking water, bedding and propane for the stove. The cabin has no indoor plumbing.
- **Callouts** · Where you’ll sleep
- **Card** · 3 sets of bunk beds · Bunk room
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

Reserve opens Booking Confirmation. Its original gradient variant uses default 72:1400 and hover 72:1401. The logo returns Home. Dates, guests and fees display the demo values.

Use the original radial gradient paints and transforms on Reserve.

Five nights at $500 give a $2,500 subtotal. The $300 discount reduces the nightly price to $440. Adding $200 cleaning and $0 service gives $2,400.

The footer links lead to the two browse screens and four external travel resources. A same-screen link scrolls to its corresponding section.

## New Components Added

None. The screen uses existing Kit instances.

## Design Token Gaps

The file exposes no local numeric variables for page spacing. The layout measurements above document the frame reference. Instance styles and source paints supply the visual treatments.

## Content sources

[Rillway Cabin photos and amenities](https://www.recreation.gov/camping/campgrounds/234565). Dates, prices and review figures are classroom demo data.