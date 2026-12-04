---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=8-297
palette_hash: 91339daae7e659f28517a80b49a3599b5a495c160afb6f7f16824dccd4b75935
content_hash: 195141fb8e52313a69406d1448e84d40e40664af4057f0cd722130ebc54eb8a4
open_questions: 0
---

# Airbnb UI Kit color roles

Source: Airbnb (Copy), imported 2026-12-03. Navigation bindings come from Main Navigation. The kit palette is from Colors & Typography. The student selected the proposed aliases in chat. They retain the exact imported palette values. Navigation elements keep the color roles from their Figma bindings.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node | Raw value | Evidence or proposal |
|---|---|---|---|---|
| bg | background-page | 8:297 | #FFFFFF | The shared header and page background role use the bound white. |
| surface | shade-01 | 239:3762 | #FFFFFF | The kit's reservation and booking summary card surfaces are white. |
| surface-raised | shade-01 | 239:3762 | #FFFFFF | The reservation card uses the same white and a separate elevation effect. |
| border | border-default | 8:297 | #DDDDDD | The imported default border remains a general kit role. The current Main Navigation uses border-strong. |
| border-strong | neutral-04 | 239:3762 | #D3D3D3 | Current main and expanded navigation directly bind color/border/strong to this exact kit value. |
| text | text-primary | 8:297 | #222222 | Main Navigation primary text binding. |
| text-secondary | palette-text-secondary | 8:297 | #5E5E5E | Add guests secondary text binding. |
| text-disabled | shade-01 | 238:2153 | #FFFFFF | Figma MCP verified the small disabled primary and secondary button labels are both white on #DDDDDD; retain the original rather than borrowing a neutral from the palette. Proposed alias for the required starter role. |
| primary | brand-primary | 8:297 | #FF385C | Navigation's source brand accent. Reserve will use its separate radial gradient. |
| primary-hover | primary-01 | 239:3762 | #F6475F | Proposed DS-Starter compatibility alias using an existing Kit brand shade. Airbnb's gradient button keeps its Figma hover paint. |
| primary-active | accent-02 | 239:3762 | #D03660 | Proposed DS-Starter compatibility alias using an existing Kit accent. The outer Primary Button has a pressed paint. The nested Reserve control on Page 23 has default and hover source paints. |
| on-primary | shade-01 | 239:3762 | #FFFFFF | Verified white Reserve label and white glyph in the navigation search control. |
| danger | feedback-error | 235:2641 | #C13515 | Kit's explicitly named error role. |
| success | feedback-success | 238:2378 | #008A05 | Existing positive/discount binding on Reservation Card. |
| warning | error-02 | 239:3762 | #C13515 | Proposed compatibility alias for DS-Starter's warning story, using the existing high-contrast attention color. The Airbnb screens use their own source roles. |
| info | link | 239:3762 | #004CC4 | Proposed compatibility alias for DS-Starter's informational story, using the existing Kit blue. The Airbnb link role remains distinct in the design. |
| border-subtle | background-muted | 8:297 | #EBEBEB | The main header search and account pills bind their outlines to this exact Figma paint. |
| text-muted | text-tertiary | 8:297 | #717171 | Expanded search supporting labels use the imported tertiary text paint. |
| footer-surface | neutral-01 | 239:3762 | #F7F7F7 | The approved MontanaDesktopSections footer uses this kit paint on frame 2429:3251. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 6.48:1 | pass |
| text-secondary | surface | 6.48:1 | pass |
| text-secondary | surface-raised | 6.48:1 | pass |
| text-disabled | bg | 1.00:1 | disabled (exempt) |
| text-disabled | surface | 1.00:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.00:1 | disabled (exempt) |
| text-muted | bg | 4.88:1 | pass |
| text-muted | surface | 4.88:1 | pass |
| text-muted | surface-raised | 4.88:1 | pass |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 5.54:1 | pass |
| warning | surface | 5.54:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Pending roles and student review

- Figma MCP verified that the source Primary Button uses Gradient 02 at rest (238:2166), Gradient 03 on hover (238:2156), and Gradient 01 when pressed (238:2162). The required `primary-hover` and `primary-active` starter aliases take solid colors. Use the exact source gradients for the Airbnb button states.
- Assignment 2 Project Brief, section 2, requires the Airbnb Kit colors to be bound to semantic tokens. Session 2, slides 33 and 35, directs students to check the roles against their design and import the Kit palette. The three demo screens provide no warning or info feedback color. The four compatibility aliases above are engineering proposals for the starter catalog, using existing imported colors. They do not define colors for the Airbnb screens.
- Q: Use this proposed shared mapping? → A: “采用配色方案” (AI proposal, chosen in chat). The selected proposal is ready for preparation and formal approval of the generated revision.
