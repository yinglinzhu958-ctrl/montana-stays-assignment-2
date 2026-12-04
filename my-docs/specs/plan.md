# Montana Stays website implementation plan

## Design system

### Brand

Use Airbnb (Copy), page Assignment 2 – Final Desktop Screens. Preserve the kit artwork, including rose Callout Icons and dark Property Type Options.

### Token intent

Use the approved navigation and search borders, neutral surfaces, selected filter styles and Reserve gradient. Use the kit's typography and section dimensions documented in the final frame inventories.

### Parts

Navigation supplies the header and search presentation. Tag supplies category and amenity labels. Card supplies listing tiles with optional destination links. Button supplies Reserve and Back to stays as native links. Accordion supplies independently expandable booking panels. Link supplies footer text and genuine destinations where specified. Use the Text public API for headings and labels with matching styles.

The catalog Card exposes listing data and generic children. The reservation card and confirmation receipt do not have dedicated reviewed variants. Check composition against the inventory before implementing either. The Icon registry exposes add, close and search. Source the original callout and property artwork from the final frames. Resolve any missing public component behavior or appearance through the component workflow.

## Website

### Pages

| Page | Route | Desktop reference |
|---|---|---|
| Home | / | Home, 2371:726 |
| Listing Detail | /listing/rillway-cabin | Listing Detail, 2371:947 |
| Booking Confirmation | /booking-confirmation | Booking Confirmation, 2371:1083 |

### Sections and copy

| Page | Sections in order | Main copy and source |
|---|---|---|
| Home | Header, photo hero with services and search, past reservations, filters and listing gallery, shared footer | “Start your trip to Montana”, “Your reservations”, “Stays in Montana”. See [Home inventory](../inbox/page-1-home.md). |
| Listing Detail | Header, title with actions, five photos, summary with rating and highlights, booking card, description, two sleep cards, footer | “Rillway Cabin”, “Guest favourite”, “Reserve”, “Where you’ll sleep”. See [Detail inventory](../inbox/page-2-listing-detail.md). |
| Booking Confirmation | Header, back action and title, three panels, receipt with property note, footer | “Booking confirmed”, “Trip details”, “Before you go”, “Back to stays”. See [Confirmation inventory](../inbox/page-3-booking.md). |

### Data and actions

Use the existing Montana records and local photographs. Read missing listing metadata and display copy from the final frames. Set link destinations to the three page routes. Preserve the approved presentation behavior of search, Share and Show all photos. Verify category counts, save state, route transitions, keyboard focus and the $2,400 total. Compare each rendered page with the full-size reference at 1440 px.
