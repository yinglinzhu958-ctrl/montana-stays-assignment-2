---
kind: component
component: Navigation
revision: 3
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=235-2441
scope_nodes: [8:297, 234:4360]
facts_complete: true
open_questions: 0
---

# Navigation — Assignment 2

## 1. Request and source

Implement and review the shared Main Navigation in Storybook, sourced from Airbnb (Copy). Live Figma Desktop MCP and verified original asset responses, 2026-12-03. Page assembly and instance-specific typography are a later plan. This plan follows workflow v1.0 rules R01–R09 and the design-system spec v1.1.

Main Navigation (`8:297`) is 1440 × 81. The kit also contains Stays Navigation and Expanded Stays Navigation. Scope includes Main Navigation and Expanded Stays Navigation on Page 23. Frame references are Home `2371:726`, Listing Detail `2371:947` and Booking Confirmation `2371:1083`.

## 2. Role and interaction

The Figma header shows the logo, a search pill (Anywhere, Any week, Add guests), Become a Host, language and profile graphics. The student confirmed the demo behavior in chat. The logo links to Home. The remaining items display as shown in Figma.

## 3. Existing components and scope

Add `src/components/Navigation/Navigation.tsx`, `Navigation.css` and `Navigation.stories.tsx` after approval. The project's Figma report classifies the search pill (`27:9260`) and Login group (`8:194`) as internal Navigation layers based on their placement in the source design context. The Logo instance resolves to the original Logo component (`8:192`) and its exact PNG. The starter has no Logo component. The proposed mapping uses the original image inside the native Home link.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo `8:227` | Logo `8:192`, matched by original node and image | Single component | Main Navigation | none — render the original PNG inside the native Home link | confirmed |

## 5. State and keyboard

| Node | Observed composition | Proposed behavior |
|---|---|---|
| `8:297` | Main Navigation, default header | Logo links to Home and is in the Tab order. Search, Host, language and profile are display elements. |

The Main Navigation source does not define a separate hover, pressed, focus or disabled appearance. Verify keyboard access to actionable controls. Check the child sources separately for supported visual states.

## 6. Color and token mapping

| Use | Observed value | Proposed role binding |
|---|---|---|
| Bar and search pill fills | `#FFFFFF` | Figma `color/background/page` |
| Bar border | `#D3D3D3` | Figma `color/border/strong`, verified on master 8:297 and Page 23 instance 2371:949 on 2026-12-04 |
| Search pill border | `#EBEBEB` | Figma `color/background/muted` is the existing binding |
| Search labels and host label | `#222222` | Figma `color/text/primary` |
| Add guests | `#5E5E5E` | Figma `color/text/secondary` |
| Brand accent | `#FF385C` | Figma `color/brand/primary` |
| Profile base icon paint | `#717171` | Preserve the exact source paint. Figma variable `color/text/tertiary` has the same value; use a separate icon role if that paint is unbound. |
| Profile mask `imgGroup5` | `#737373` | Preserve the original SVG mask and its alpha. This is source mask data rather than a CSS text or icon color. |

## Layout and typography

| Element | Figma source values |
|---|---|
| Header | 1440 × 81 with 1 px source border |
| Logo | 102 × 32 at (80, 21) |
| Search pill | 352 × 48 at (544, 17), radius 500, 28 px left padding, 8 px right padding, 24 px inner gap |
| Search labels | Inter Semi Bold 13 for Anywhere and Any week, Inter Regular 13 for Add guests, with 16 px gaps and 24 px dividers |
| Login group | 249 × 38 at (1111, 21), 81 × 38 profile pill with radius 29, 16 px language graphic, Inter Semi Bold 14 for Become a Host |

Reuse exact semantic variables and layout tokens where value and role match. Import the Figma bindings via `ds:figma`. For missing geometry or verified source paints, record the source layer/value, define the exact layout token or primitive and semantic alias in the appropriate editable source, and regenerate with `ds:tokens`. Preserve fractional icon geometry in original SVG paths.

Main component fill is a bound white paint. Record the Storybook comparison background separately. Design context reports a pill shadow `0 4px 2px rgba(0,0,0,0.04)`. Preserve exact dimensions, shadow and alpha using evidenced layout tokens. Compare imported values before approving semantic mappings. The Main Navigation master uses Inter Semi Bold at 13 px for Anywhere and Any week. Page 23 shows those compact labels only on Listing Detail. The page-specific typeface is separate from the master baseline. The master supplies the Storybook baseline and the page instances supply the page-specific reference. Verify exact web font availability for the page override before treating its appearance as matched.

## 7. Assets

MCP exposes the original 102 × 32 logo PNG and 11 SVGs for dividers, search, language and profile. All 12 asset endpoints returned HTTP 200. The logo is 35,011 bytes with SHA-256 prefix `3956c591c87f`. The SVG hashes in source order are `38cb5ec4df2c`, `e0b22d584a55`, `d6a69a51cf53`, `e4081c795956`, `1e4d97119446`, `586a0c12fb9b`, `7753c0d72c54`, `1db73166cca6`, `dd67e2b2063a`, `d47be8736ffe`, and `9995f85bb9b0`. Preserve the original geometry, colors, masks and source ordering, and package stable project assets for deployment.

## 8. Public API

Propose `homeHref` for the Logo link, with `/` as the default. Keep the displayed copy from Figma. Add variant main or expandedStays, with a showCompactSearch option for main. The logo links Home. The demo search displays the Figma copy and exposes no input or unconnected buttons.

## 9. Q&A

| ID | Decision | Proposed answer | Status |
|---|---|---|---|
| Q-01 | Header behavior for the classroom demo | Logo links to Home. Search, Host, language and profile appear as designed as display elements. | confirmed in chat |
| Q-02 | Logo mapping | Use the original Logo PNG directly inside the Home link, following the student's instruction to reproduce the kit strictly. | resolved by source and user direction |
| Q-03 | Typography differs between master and page instances | Follow each Figma source in its own context. The shared Storybook baseline uses the master typography. Record the instance typography as a page-specific verification requirement. | resolved by source and user direction |

## 10. Verification

Render the default header in Storybook and compare its full canvas to Figma at desktop width. Check colors, text, source asset geometry, alignment, actual Tab order and confirmed click behavior. Verify child component identity and callbacks in Storybook play. Run `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck` and `pnpm ds:guard` after implementation.

## 11. Page 23 source changes and review

The approved revision 2 is preserved in the Git baseline. The master border now binds to color/border/strong. The compact search is visible on Detail and hidden on Home and Confirmation. These are observed instance overrides. The separate expanded search on Home is one existing variant of the same Navigation set.

| Source | Structure and appearance | Storybook target |
|---|---|---|
| Main Navigation 8:297 | Default bar, original Logo, compact search and account graphics | Full 1440 × 81 master with native home link. Exercise the compact-hidden option at the two page instances. |
| Expanded Stays Navigation 234:4360 | White 743 × 64 master, strong border, four text groups and three dividers. Master field widths 209 / 129 / 129 / 209. The last icon is a 48 × 48 original vector group. | Default master size plus the Page 23 instance at 1280 × 64. Its four text frames fill the available width. |
| Home search instance 2371:739 | Where / Search destinations, Check-in / Add dates, Check-out / Add dates, Who / Add guests. Inter 12 semibold and 14 regular. The supporting labels bind to color/text/tertiary (#717171). | Display the browse state visible in the submitted prototype. Check the four text groups, divider heights and search glyph in both render sizes. |

Expanded master source layers are 234:4349 (25-pixel divider) and 234:4356 (search glyph). Its remaining direct groups contain text, not child component instances. Keep both original SVG exports. Verify the logo is keyboard accessible, verify its actual destination, and check that decorative items do not enter the Tab sequence. Native keyboard focus remains available. The two source variants have no designed disabled state. Student records that finding during the four checks.

Approval requested for revision 3. Human visual QA and sign-off take place after implementation.
