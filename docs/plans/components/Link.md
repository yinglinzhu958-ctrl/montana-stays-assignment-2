---
kind: component
component: Link
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=238-2309
scope_nodes: [238:2325, 238:2327]
facts_complete: true
open_questions: 0
---

# Link — Assignment 2 – Final Desktop Screens

## Role and source

The revised Support, Hosting and Airbnb columns use Medium Subtle Link with Icon Off. Help Center instances 2432:3072, 2432:3122 and 2432:3172 show the same 14 px Inter Regular label on all three pages. They have no prototype action. The instructor's example treats these footer entries as display-only. For page assembly, render entries without a destination as text. Storybook will also demonstrate a live anchor with a known local destination to check the reusable Link's keyboard behavior. The design-system workflow R01–R09 applies.

## Source variants, tokens and assets

| Variant | Node | Exact treatment |
|---|---|---|
| Default | 238:2325 | Transparent fill, 14 px Inter Semibold text in #222222, no underline or icon. The master measures 83 × 17 and the wider Browse cabin stays instance measures 132 × 17. |
| Focus | 238:2327 | Same label, 2 px #222222 outline, 2 px internal padding and 4 px radius. The master measures 89 × 21. Keyboard focus applies to the whole anchor. |

Use the approved primary-text role and the Inter 14 regular tokens observed in the three final-screen instances. The master reference above documents the typography override. Use the measured focus geometry for actionable links. The footer surface belongs to the parent layout. Both variants contain only text. No source icon assets or nested instances are used. No disabled, pressed or hover appearance exists for this scoped variant.

## Public API and implementation

Add a footer presentation to the existing Link API. A footer label without an href renders as non-focusable text. With an href, render a native anchor and map keyboard focus to :focus-visible. Preserve current callers' existing behavior. Page assembly uses the approved display-only scope for the instructor-layout footer labels.

## Q&A and verification

Decision to approve: match the regular-weight footer instances, with display-only labels where no destination is specified. Compare the label against the Help Center instance. For the live-anchor example, verify Tab, the dark outline and Enter navigation. Check the static label stays outside the Tab order. Run ai:check Link and ai:verify Link, then request student review.
