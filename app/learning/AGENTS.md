# LEARNING DOMAIN KNOWLEDGE BASE

**Scope:** `app/learning/**`

## OVERVIEW
Self-contained learning feature for the first NerdMath lesson: data contract, seed lesson, pure scoring, reducer runtime, controlled SVG widget, and lesson UI.

## STRUCTURE
```
app/learning/
|-- contracts.ts                 # Shared domain types
|-- lessons/combiningParts.ts     # First lesson seed data
|-- runtime/reducer.ts            # State machine, events, restore guard
|-- scoring/fractionAreaSelect.ts # Pure validator/scorer
`-- components/
    |-- LearningHome.tsx          # Dashboard/lesson entry
    |-- LessonRuntime.tsx         # Runtime shell and persistence
    |-- LearningRenderer.tsx      # Block/widget bridge
    |-- FractionAreaSelectWidget.tsx
    `-- LessonExperience.module.css
```

## WHERE TO LOOK
| Task | File | Notes |
| --- | --- | --- |
| Add/change lesson data | `lessons/combiningParts.ts` | Keep prompt, renderer blocks, widgets, feedback as data |
| Change domain shape | `contracts.ts` | Update tests and all layer boundaries together |
| Change answer logic | `scoring/fractionAreaSelect.ts` | Pure function, no React/DOM/session access |
| Change phase behavior | `runtime/reducer.ts` | Reducer owns phases, attempts, event log |
| Change rendered lesson flow | `components/LessonRuntime.tsx` | UI dispatches actions, persists `sessionStorage` |
| Change widget interaction | `components/FractionAreaSelectWidget.tsx` | Controlled value in, `onChange` out |
| Change visual states | `components/LessonExperience.module.css` | Use root tokens from `app/globals.css` |

## CONVENTIONS
- Lesson content is data-driven: `LearningItem.renderer.blocks` plus `widgets` keyed by widget id.
- Current widget id is exactly `fraction-area-select 1`; tests and restore logic depend on it.
- Valid one-third answers are all three vertical thirds: `["left-column"]`, `["middle-top", "middle-bottom"]`, and `["right-top", "right-bottom"]`.
- `UserInputMap` stores learner input by widget id. It must not store correctness.
- Scorer output stays serializable: status, message, invalid region ids, earned, total.
- Reducer appends events for learning actions; `START_OVER` clears current input but preserves prior event history with a `start_over` event.
- Session persistence uses `sessionStorage` key `nerdmath:learning-session:v1`, with version and lesson id validation.
- SVG regions need mouse and keyboard support: `role="button"`, `tabIndex={0}`, `aria-label`, `aria-pressed`, Enter/Space handling.

## ANTI-PATTERNS
- Do not import scorer functions into `components/LearningRenderer.tsx` or `FractionAreaSelectWidget.tsx`.
- Do not make the widget compute correctness or inspect feedback copy.
- Do not replace native SVG with canvas or a drawing library for this lesson.
- Do not reveal correct answer on first incorrect attempt; runtime feedback controls hint/retry/explanation timing.
- Do not add Markdown parsing, dynamic widget registry, or backend persistence here.
- Do not assume only `left-column` is correct.

## TESTS
```bash
npm run test:learning
npm run typecheck
```

When changing this subtree, update `tests/learning/learning.test.ts` for pure contract, scorer, reducer, and restore behavior. UI-only changes still need manual/browser QA because Node tests do not render the lesson surface.
