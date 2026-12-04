# Montana Stays specification

## User stories

### Find a cabin (Priority: P1)

Given the Home gallery with 12 stays, when the visitor selects Cabins, then five cabins appear. Selecting All stays restores all twelve.

### Inspect Rillway Cabin (Priority: P1)

Given the filtered or complete gallery, when the visitor activates Rillway, then the detail page shows its five photographs, highlights, bunk room and reservation information.

### Review the trip (Priority: P1)

Given the Rillway detail page, when the visitor activates Reserve, then the confirmation page shows the same trip. Back to stays returns to Home.

## Edge cases

Only the Rillway listing has a detail route. Collapsing Booking confirmed also hides its return link. The Back action near the confirmation title returns to Listing Detail.

## Functional requirements

- FR-001 Filter by All stays, Cabins, Fire lookouts and Lodges.
- FR-002 Open the detail and confirmation pages through real links and support direct entry and browser history.
- FR-003 Toggle Save on the detail page and open or close each confirmation accordion separately.
- FR-004 Preserve the presentation-only header search and visual controls specified in the desktop design.

## Key entities

A stay has a name, category and photograph. A Rillway trip has dates, nights, guest count, a discount and cleaning fee.

## Success criteria

- SC-001 The four filters show 12, 5, 3 and 4 records respectively.
- SC-002 December 12–17, 2026 is five nights for one guest. Five nights at $500 less $300 plus $200 cleaning and $0 service totals $2,400.
- SC-003 Mouse and keyboard both complete the Home → Rillway Cabin → Booking Confirmation → Home flow.
- SC-004 The three rendered desktop pages match the section order and kit appearance in their final Figma frames.

## Clarifications

The student chose the instructor's layout, Montana content and the original kit colors. The three final desktop frames govern the website. The instructor accepted Codex for the assignment.
