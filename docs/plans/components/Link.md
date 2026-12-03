---
kind: component
component: Link
revision: 1
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=238-2309
scope_nodes: [238:2325, 238:2327]
facts_complete: true
open_questions: 0
---

# Link — Assignment 2 – Final Desktop Screens

## Role and source

The three footers on the final desktop screens use Medium Subtle Link with Icon Off. The Browse cabin stays instance (2377:2632) has an ON_CLICK destination. The two site links navigate to Home or Listing Detail, including a heading anchor when already on the destination. Four other links open the resource addresses recorded in the Figma prototype. The design-system workflow R01–R09 applies.

## Source variants, tokens and assets

| Variant | Node | Exact treatment |
|---|---|---|
| Default | 238:2325 | Transparent fill, 14 px Inter Semibold text in #222222, no underline or icon. The master measures 83 × 17 and the wider Browse cabin stays instance measures 132 × 17. |
| Focus | 238:2327 | Same label, 2 px #222222 outline, 2 px internal padding and 4 px radius. The master measures 89 × 21. Keyboard focus applies to the whole anchor. |

Use the approved primary-text role, the original Inter 14 semibold text tokens and the measured focus geometry. The footer surface belongs to the parent layout. Both variants contain only text. No source icon assets or nested instances are used. No disabled, pressed or hover appearance exists for this scoped variant.

## Public API and implementation

Add a subtle variant to the existing src/components/Link public API. Preserve default/inline and existing native href, keyboard, disabled, and external behavior for current callers. On these footers, use a plain anchor with its actual href. Map focus to :focus-visible. Use the verified four external hrefs and the selected local route/section anchors in page data after sign-off.

## Q&A and verification

Decision to approve: use the subtle link for the final desktop footers. Compare Default and real Tab focus on the gray surface. Check the source outline, accessible label, current-tab URL and absence of external icon or invented disabled story. Run ai:check Link and ai:verify Link, then request student review.
