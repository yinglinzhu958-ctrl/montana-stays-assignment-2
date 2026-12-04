---
kind: component
component: StaySave
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/QcReIhH0U0AGNuFahs3Ncj/Airbnb--Copy-?node-id=2429-4431
facts_complete: true
open_questions: 0
---

# Listing detail Save control

**Observed facts.** The final detail header uses the small secondary Button. The saved state at 2432:3222 changes its label to Saved. Button/SaveStay in Storybook uses the same dark text, white surface, focus treatment and native keyboard behavior. The signed scope for Button/SaveStay has aria-pressed false. The page checker rejects a binding to this finite prop even when the Storybook play function exercised both values.

**Composition and state.** Register StaySave as a composition of the existing Button. Each mounted control keeps a local boolean, starts at Save, and toggles between Save and Saved with click, Enter or Space. Supply the current aria-pressed value and visible label to Button from inside the composition. The page uses the catalog component's default appearance. All six signed components retain their recorded scope.

**Token and asset mapping.** Button presentation save supplies all colors, typography, focus and spacing. No new token, icon or source artwork is needed.

**Review.** Provide one default story that exercises pointer and keyboard activation and returns to the initial state. After the student records its review, place it beside Share and retest both states on the listing route.
