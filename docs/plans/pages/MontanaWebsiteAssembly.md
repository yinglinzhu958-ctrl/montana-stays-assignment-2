---
kind: page
site: Montana Stays
revision: 1
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; docs/plans/pages/MontanaDesktopDesign.md; final Figma frames 2371:726, 2371:947, 2371:1083
---

# Three desktop website routes, revision 1

Approve the assembly scope for the existing React site. The instructor-layout plan covers the Figma designs. This scope connects those designs to navigable pages.

| Route | Reviewed parts | Required behavior |
|---|---|---|
| Home at / | Navigation, Tag, Card, Link | Filter the 12 records into 5 cabins, 3 lookouts and 4 lodges. Rillway opens its detail route. |
| Listing Detail at /listing/rillway-cabin | Navigation, Button, Link | Render the five photos, highlights, original kit icons, booking details and sleep cards. Save toggles. Reserve opens confirmation. |
| Booking Confirmation at /booking-confirmation | Navigation, Accordion, Button, Link | Initially open Booking confirmed. Toggle each panel and return home via Back to stays. Back by the title opens Listing Detail. |

Use the page inventories for section order, wording, original component appearances and 1440 px placement. Use the existing local photograph set and the trip calculation in the specs. Use native links through the public APIs. Page containers own placement and route state. Eligible starter components may supply matching static text. For the reservation card, receipt and icon artwork, establish exact public API or source-asset mappings before generation. This approval covers page assembly. Any required change to a shared component follows its own plan and review.

Verify all three direct routes and refresh, browser Back/Forward, category counts, reserve and return, the accordion focus order and the shared $2,400 total. Run the page checks, type checks, token guards and production build. Compare the rendered pages with the three exported Figma references before student acceptance.
