# NerdMath Learning System Implementation Plan

## TL;DR
> Summary:      Implement the first NerdMath learning lesson, `Combining Parts`, with a minimal Perseus-inspired data contract, runtime shell, controlled SVG fraction-area widget, pure validation/scoring, session progress, and token-seeded UI. Do not clone Perseus wholesale: keep the first lesson small, explicit, and testable.
> Deliverables:
> - First lesson seed data for `Color 1/3 of the shape.`
> - Minimal learning contracts: item, renderer data, widget config, user input map, events, validation/score result
> - Runtime reducer and session persistence
> - Controlled `fraction-area-select` SVG widget
> - Lesson shell with hint, retry, skip, explanation, concept connection, and progress reflection
> - Token-seeded CSS using current `app/globals.css`
> - Unit tests for contracts/reducer/scorer and Browser QA scenarios
> Effort:       Medium
> Risk:         Medium - new domain/runtime boundaries and interactive SVG state, but intentionally limited to one widget and one lesson

## Scope
### Must have
- Implement one complete first lesson:
  - title: `Combining Parts`
  - prompt: `Color 1/3 of the shape.`
  - widget: `fraction-area-select`
  - shape: square divided into three equal vertical columns, where the middle and right columns are subdivided.
- Store the problem as data, not as hard-coded component-only constants.
- Accept all valid `1/3` selections:
  - `["left-column"]`
  - `["middle-top", "middle-bottom"]`
  - `["right-top", "right-bottom"]`
- Use a minimal Perseus-inspired architecture:
  - data contract
  - renderer-shaped lesson data
  - widget-id keyed `UserInputMap`
  - controlled widget UI
  - separate validator/scorer
  - runtime shell lifecycle
- Use native SVG for the shape. No new drawing library for lesson 1.
- Use React reducer/state flow for runtime actions.
- Use current `app/globals.css` tokens as design seed:
  - `--background`, `--surface`, `--surface-muted`, `--line`, `--text`, `--muted`, `--blue`, `--blue-strong`, `--green`, `--amber`, `--shadow`
- Preserve the user's prior constraint: do not run `npm run build`.

### Must NOT have
- Do not implement Perseus Markdown parser or `[[☃ widget 1]]` syntax.
- Do not add a dynamic plugin system.
- Do not add editor/authoring tools.
- Do not add backend/API persistence.
- Do not implement multi-lesson adaptive recommendations.
- Do not implement expression/numeric/KAS scoring.
- Do not add Konva, Fabric, SVG.js, React Flow, or D3 for this first lesson.
- Do not import ref-prototype CSS wholesale.
- Do not treat only the left column as correct.
- Do not weaken or skip tests to pass verification.

## Verification Strategy
> Zero human intervention - all verification is agent-executed.
- Test decision: TDD for pure contract/reducer/scorer logic; tests-after for UI wiring; Browser QA for the lesson surface.
- QA policy: every todo has an agent-executed scenario.
- Evidence: `.omo/evidence/task-<N>-<slug>.<ext>`
- Build policy: do not run `npm run build`; use `npm run typecheck` and test/browser evidence instead.
- If adding a test runner requires dependencies, request permission before installation if the environment blocks package install.

## Execution Strategy
### Parallel Execution Waves
> Target 5-8 todos per wave. This plan has a small critical path, so waves stay focused.

Wave 1 (no deps): T1, T2, T3
Wave 2 (after T1-T3): T4, T5, T6
Wave 3 (after T4-T6): T7, T8, T9
Wave 4 (after T7-T9): T10, T11, T12
Final verification wave: F1-F4

Critical path: T1 -> T2 -> T4 -> T5 -> T7 -> T8 -> T10 -> final Browser QA

### Dependency Matrix
| Todo | Depends on | Blocks | Can parallelize with |
| --- | --- | --- | --- |
| T1 | none | T2, T4, T5, T6 | T2 setup only after contract names settle |
| T2 | T1 contract names | T4, T5, T7 | T3 |
| T3 | none | T7, T8, T10 | T1, T2 |
| T4 | T1, T2 | T5, T7 | T6 |
| T5 | T1, T2, T4 | T7, T8 | T6 |
| T6 | T1, T2 | T7, T8 | T4, T5 |
| T7 | T3, T4, T5, T6 | T8, T9, T10 | none |
| T8 | T7 | T10, T11 | T9 |
| T9 | T7 | T10, T11 | T8 |
| T10 | T8, T9 | T11, T12 | none |
| T11 | T10 | final verification | T12 |
| T12 | T10 | final verification | T11 |

## Todos
> Implementation + Test = ONE todo. Never separate.

- [ ] T1. Add minimal learning contracts and first lesson seed data
  What to do / Must NOT do:
  Create `app/learning/contracts.ts` and `app/learning/lessons/combiningParts.ts` or equivalent local paths. Define `LearningItem`, `LearningRendererData`, `LearningBlock`, `LearningWidget`, `FractionAreaSelectOptions`, `UserInputMap`, `AttemptEvent`, `ValidationResult`, `ScoreResult`, and the `combiningPartsLesson` seed data. Use `blocks + widgets`, not Markdown parser. Include five visible regions and three correct selections. Do not encode correctness inside learner input.
  Parallelization: Can parallel N | Wave 1 | Blocks T2, T4, T5, T6
  References:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_DATA_CONTRACT_REPORT.md:70-116`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_DATA_CONTRACT_REPORT.md:189-218`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_DATA_CONTRACT_REPORT.md:417-428`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md:33-47`
  - `.omo/drafts/learning-system-implementation.md:148`
  Acceptance criteria:
  - `combiningPartsLesson.widgets["fraction-area-select 1"]` exists.
  - `correctSelections` equals normalized variants for left, middle, and right columns.
  - `UserInputMap` type stores widget input by widget id.
  - No production UI component imports the seed data by reaching into CSS or DOM.
  QA scenarios:
  - CLI data dump: `node -e "import('./app/learning/lessons/combiningParts.ts').then(m=>console.log(JSON.stringify(m.combiningPartsLesson.widgets['fraction-area-select 1'].options.correctSelections)))"` if TS runtime support exists; otherwise use the project's chosen test runner to assert the same. Evidence: `.omo/evidence/task-1-contract-data.txt`
  - Type contract check: `npm run typecheck`. Evidence: `.omo/evidence/task-1-typecheck.txt`
  Commit: Y | `feat(learning): add first lesson data contract` | Files under `app/learning/**`

- [ ] T2. Add a minimal test harness for pure learning logic
  What to do / Must NOT do:
  Add the lightest test runner compatible with the repo, preferably Vitest if dependency install is acceptable. If dependency install is blocked or rejected, add a Node-based TypeScript-compatible test script using existing tooling only. Write failing-first tests before implementing reducer/scorer behavior in later todos. Do not add broad framework churn.
  Parallelization: Can parallel Y | Wave 1 | Blocks T4, T5, T7
  References:
  - `package.json:5-25` currently has `typecheck` only.
  - `tsconfig.json:1-24` has strict TypeScript settings.
  Acceptance criteria:
  - A test command exists, e.g. `npm run test` or `npm run test:learning`.
  - A placeholder or initial contract test can run and fail/pass deterministically.
  - The runner does not require `npm run build`.
  QA scenarios:
  - CLI test command: `npm run test:learning` or selected equivalent exits 0 after the initial harness is in place. Evidence: `.omo/evidence/task-2-test-harness.txt`
  - Guard: `npm run build` is not invoked. Evidence: `.omo/evidence/task-2-command-log.txt`
  Commit: Y | `test(learning): add learning logic test harness` | `package.json`, config/test files if needed

- [ ] T3. Establish token-seeded lesson layout styles
  What to do / Must NOT do:
  Add CSS module(s) for the lesson shell and fraction widget using current token seed. Preserve 8px radius where controls/cards need rounding. Match screenshots: large white lesson canvas, black partition lines, yellow selected fill, teal focus/correct glow, muted reset. Do not copy ref-prototype's large-radius, fixed 450px rail, or raw palette wholesale.
  Parallelization: Can parallel Y | Wave 1 | Blocks T7, T8, T10
  References:
  - `app/globals.css:1-13`
  - `app/page.module.css:1-260`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/ref-prototype/app/components/LessonScreen.module.css:192-320`
  - User images: `codex-clipboard-8c1d687d...png`, `codex-clipboard-c53505f9...png`, `codex-clipboard-c79898db...png`
  Acceptance criteria:
  - CSS uses `var(--...)` current tokens for surfaces, text, blue/green/amber/shadow.
  - SVG states include unselected, selected, hovered, focused, submittedCorrect, submittedIncorrect, disabledReset.
  - Mobile/desktop constraints prevent text overlap and keep the SVG visible.
  QA scenarios:
  - Static CSS audit: `rg -n "#fde8a5|#22c95a|border-radius: 25px|450px" app` must show no copied ref-prototype styling except intentionally documented derived values. Evidence: `.omo/evidence/task-3-css-audit.txt`
  - Browser screenshot after T10 confirms selected and focus/correct states visually. Evidence: `.omo/evidence/task-3-browser.png`
  Commit: Y | `feat(learning): add token-seeded lesson styles` | CSS modules and any style imports

- [ ] T4. Implement pure validation and scoring for `fraction-area-select`
  What to do / Must NOT do:
  Add `validateFractionAreaSelect` and `scoreFractionAreaSelect` pure functions. First write tests that fail for empty input, unknown region id, correct left, correct middle pair, correct right pair, partial middle, partial right, mixed pieces, and over-selection. Then implement. Do not read React state or DOM from scorer.
  Parallelization: Can parallel Y | Wave 2 | Blocks T5, T7
  References:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_ARCHITECTURE_BLUEPRINT.md:192-239`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_CALLCHAIN_TRACES.md:446-466`
  - `.omo/drafts/learning-system-implementation.md:196-207`
  Acceptance criteria:
  - Empty input returns `empty`.
  - Unknown region returns `invalid`.
  - All three vertical thirds return `correct`.
  - Partial/mixed selections return `incorrect`.
  - Function input/output is serializable and independent of React.
  QA scenarios:
  - RED proof: run scorer tests before implementation and capture expected failures. Evidence: `.omo/evidence/task-4-red.txt`
  - GREEN proof: run scorer tests after implementation and capture pass. Evidence: `.omo/evidence/task-4-green.txt`
  Commit: Y | `feat(learning): score fraction area selections` | `app/learning/scoring/**`, tests

- [ ] T5. Implement runtime reducer and event log
  What to do / Must NOT do:
  Add `learningReducer` and actions for `PROBLEM_STARTED`, `INPUT_CHANGED`, `CHECK`, `START_OVER`, `OPEN_HINT`, `RETRY`, `SKIP`, `OPEN_EXPLANATION`, `CONFIRM_CONCEPT`, and `RESTORE_SESSION`. First write tests for state transitions and event logging. Reducer must call validation/scoring only through injected or imported pure functions. Do not put UI rendering logic in reducer.
  Parallelization: Can parallel Y | Wave 2 | Blocks T7, T8, T9
  References:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md:69-101`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md:105-141`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_ARCHITECTURE_BLUEPRINT.md:241-253`
  - React `useReducer` docs: https://react.dev/reference/react/useReducer
  Acceptance criteria:
  - Input change updates `UserInputMap` and appends `input_changed`.
  - Check on correct selection transitions to `submitted-correct` and appends `answer_submitted` + `answer_correct`.
  - Check on incorrect selection transitions to `submitted-incorrect` and appends `answer_submitted` + `answer_incorrect`.
  - Hint/retry/skip/explanation events are recorded distinctly.
  - Start over clears current input and resets phase without deleting previous attempt log unless explicitly designed as a new event.
  QA scenarios:
  - RED proof: reducer transition tests fail before implementation. Evidence: `.omo/evidence/task-5-red.txt`
  - GREEN proof: reducer transition tests pass. Evidence: `.omo/evidence/task-5-green.txt`
  Commit: Y | `feat(learning): add runtime reducer and events` | `app/learning/runtime/**`, tests

- [ ] T6. Implement lightweight renderer and widget bridge
  What to do / Must NOT do:
  Add a renderer that reads `LearningRendererData.blocks` and `widgets`, resolves `fraction-area-select`, passes `widgetId`, `options`, current user input, and `onUserInput`. Keep it intentionally static: one local map is fine. Do not build Markdown parsing or a dynamic registry.
  Parallelization: Can parallel Y | Wave 2 | Blocks T7, T8
  References:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_ARCHITECTURE_BLUEPRINT.md:114-124`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_CALLCHAIN_TRACES.md:22-38`
  - `.omo/drafts/learning-system-implementation.md:183-190`
  Acceptance criteria:
  - Renderer mounts the fraction widget from data.
  - Renderer does not import scorer.
  - Renderer emits `onUserInput(widgetId, nextInput)` only.
  - Unknown widget type fails visibly in development or renders a clear unsupported-widget fallback.
  QA scenarios:
  - Component smoke test: render renderer with seed data and assert prompt and SVG are present. Evidence: `.omo/evidence/task-6-renderer-test.txt`
  - Static audit: `rg -n "scoreFraction|validateFraction" app/learning/components` returns no renderer-level scoring coupling. Evidence: `.omo/evidence/task-6-coupling-audit.txt`
  Commit: Y | `feat(learning): add lesson renderer bridge` | `app/learning/components/**`, tests

- [ ] T7. Implement controlled SVG `FractionAreaSelectWidget`
  What to do / Must NOT do:
  Render the square as SVG with interactive regions from data. Use `<rect>` for rectangular regions and `<polygon>` for triangle regions or all regions. Add keyboard activation and accessible labels. Clicking a selected region toggles it off. Clicking unselected regions adds it. Do not compute correctness here. Do not use canvas or external geometry libraries.
  Parallelization: Can parallel N | Wave 3 | Blocks T8, T10
  References:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/ref-prototype/app/components/LessonScreen.tsx:66-131`
  - MDN SVG polygon: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/polygon
  - MDN SVG pointer-events: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pointer-events
  - `.omo/drafts/learning-system-implementation.md:191-195`
  Acceptance criteria:
  - Initial state matches Image #1: black partition lines, no yellow fill.
  - Selecting left column matches Image #2: left fill yellow.
  - Focus/correct state can match Image #3: teal outline/glow plus yellow fill.
  - Middle and right subregions can be selected independently.
  - Keyboard users can focus and toggle regions.
  QA scenarios:
  - Component interaction test: click left region and assert `onUserInput` receives `["left-column"]`. Evidence: `.omo/evidence/task-7-left-click.txt`
  - Component interaction test: keyboard toggle middle top and bottom and assert selected ids are emitted. Evidence: `.omo/evidence/task-7-keyboard.txt`
  - Browser screenshot after integration: capture initial, selected, correct/focus states. Evidence: `.omo/evidence/task-7-browser-*.png`
  Commit: Y | `feat(learning): add SVG fraction area widget` | widget component, CSS, tests

- [ ] T8. Implement lesson runtime shell and homepage navigation
  What to do / Must NOT do:
  Convert the lesson surface to a client component only where interactivity is needed. Add a way from current `app/page.tsx` static shell into the lesson, likely by replacing the static lesson preview with the real first lesson or adding a `학습 시작` transition. Keep App Router structure simple. Do not add a route tree unless needed.
  Parallelization: Can parallel Y | Wave 3 | Blocks T10
  References:
  - `app/page.tsx:36-114`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/ref-prototype/app/page.tsx:12-99`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/ref-prototype/app/components/LessonScreen.tsx:14-131`
  Acceptance criteria:
  - User can reach `Combining Parts` from the app.
  - Runtime shell dispatches reducer actions for input/check/hint/retry/skip/explanation.
  - Check button disabled or empty-state guarded until selection exists.
  - Correct selection shows concept connection text from user request.
  - Incorrect selection does not reveal answer immediately.
  QA scenarios:
  - Browser QA: open `http://localhost:<port>`, click `학습 시작`, confirm `Combining Parts` and prompt visible. Evidence: `.omo/evidence/task-8-open-lesson.png`
  - Browser QA: click left column, click `확인`, confirm concept text appears. Evidence: `.omo/evidence/task-8-correct-flow.png`
  - Browser QA: click only `middle-top`, click `확인`, confirm hint/retry flow and no answer reveal. Evidence: `.omo/evidence/task-8-incorrect-flow.png`
  Commit: Y | `feat(learning): wire first lesson runtime` | `app/page.tsx`, learning shell components

- [ ] T9. Add sessionStorage persistence and progress reflection
  What to do / Must NOT do:
  Persist current lesson runtime state and event log in `sessionStorage` under a namespaced key, e.g. `nerdmath:learning-session:v1`. Restore on reload. Reflect progress in the current homepage/path panel or lesson header minimally. Do not add backend or localStorage unless explicitly chosen later.
  Parallelization: Can parallel Y | Wave 3 | Blocks T10, T11
  References:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md:105-119`
  - `.omo/drafts/learning-system-implementation.md:176-182`
  Acceptance criteria:
  - Refresh after input selection restores selected region and phase.
  - Correct completion remains distinguishable from skipped/explanation state.
  - Session data includes version and lesson id for future migration.
  - Invalid persisted JSON safely resets to initial state.
  QA scenarios:
  - Browser QA: select left column, reload, selected fill remains. Evidence: `.omo/evidence/task-9-restore-selection.png`
  - Browser QA: complete lesson, reload, progress indicator remains completed. Evidence: `.omo/evidence/task-9-restore-complete.png`
  - CLI or browser console QA: corrupt session key then reload, app does not crash. Evidence: `.omo/evidence/task-9-corrupt-session.txt`
  Commit: Y | `feat(learning): persist lesson session state` | runtime persistence, shell wiring

- [ ] T10. Polish feedback, hint, explanation, and visual states
  What to do / Must NOT do:
  Implement feedback copy and states for empty, incorrect, hint, retry, skip, explanation, correct concept connection, and completion. Add the user-provided explanation text exactly in meaning, with clean fraction formatting. Match screenshot states. Do not put long instructional text into the app outside the actual lesson feedback/explanation flow.
  Parallelization: Can parallel N | Wave 4 | Blocks T11, T12
  References:
  - User explanation text in request.
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md:51-65`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md:69-101`
  - User images #1-#3
  Acceptance criteria:
  - Correct feedback includes concept connection:
    `The fraction 1/3 means "one of three equal parts."`
    `Notice how the square is split into three vertical columns of the same size...`
    `Does that make sense?`
  - Incorrect feedback asks a hint question and does not reveal the answer.
  - Repeated miss exposes skip/explanation path.
  - Start over resets current selection and phase.
  QA scenarios:
  - Browser QA: correct left path displays concept connection. Evidence: `.omo/evidence/task-10-correct-copy.png`
  - Browser QA: middle pair path also displays concept connection. Evidence: `.omo/evidence/task-10-middle-correct.png`
  - Browser QA: partial right path displays hint/retry. Evidence: `.omo/evidence/task-10-hint-flow.png`
  - Browser QA: start over clears selected fill. Evidence: `.omo/evidence/task-10-reset.png`
  Commit: Y | `feat(learning): complete lesson feedback flow` | shell, copy/data, CSS states

- [ ] T11. Accessibility and interaction hardening
  What to do / Must NOT do:
  Ensure SVG regions are keyboard reachable and screen-reader understandable. Prefer native `<button>` overlays if SVG-only accessibility is brittle; otherwise use SVG elements with role, tabIndex, aria-pressed, and key handling. Confirm focus order and visible focus. Do not rely only on mouse click.
  Parallelization: Can parallel Y | Wave 4 | Blocks final verification
  References:
  - MDN ARIA button role: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/button_role
  - MDN SVG pointer-events: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/pointer-events
  - `REACT_MULTI_SELECT_HOW_REPORT.md:259-272` controlled renderer/onClick contract
  Acceptance criteria:
  - Tab can reach each interactive region or equivalent region button.
  - Enter/Space toggles selected state.
  - Focus ring is visible.
  - Region labels explain "left third", "middle top half of middle third", etc.
  - Check/start-over/hint controls are keyboard accessible.
  QA scenarios:
  - Browser QA: use Tab and Space/Enter to select left column and check answer. Evidence: `.omo/evidence/task-11-keyboard-flow.txt`
  - Browser accessibility snapshot or DOM audit: interactive regions have roles/labels/pressed state. Evidence: `.omo/evidence/task-11-a11y-snapshot.txt`
  Commit: Y | `fix(learning): harden SVG lesson accessibility` | widget/shell components, tests

- [ ] T12. Final test/typecheck/browser QA pass
  What to do / Must NOT do:
  Run all available non-build verification: learning tests, `npm run typecheck`, Browser QA across desktop and mobile-ish viewports. Start a dev server only if needed and tear it down after QA. Do not run `npm run build`.
  Parallelization: Can parallel Y | Wave 4 | Blocks final completion
  References:
  - User prior instruction: "빌드는 확인하지마"
  - `package.json:5-9`
  Acceptance criteria:
  - Learning tests pass.
  - `npm run typecheck` passes.
  - Browser QA screenshots prove initial, selected, correct, incorrect/hint, reset, and reload-persist flows.
  - No dev server or browser QA process remains running.
  QA scenarios:
  - CLI: `npm run test:learning` or selected equivalent. Evidence: `.omo/evidence/task-12-tests.txt`
  - CLI: `npm run typecheck`. Evidence: `.omo/evidence/task-12-typecheck.txt`
  - Browser: desktop 1280x900 full flow. Evidence: `.omo/evidence/task-12-desktop.png`
  - Browser: mobile-ish 390x844 layout no overlap. Evidence: `.omo/evidence/task-12-mobile.png`
  - Cleanup: port/process check shows no leftover QA server. Evidence: `.omo/evidence/task-12-cleanup.txt`
  Commit: N | final verification only | no production files unless fixing issues found

## Final Verification Wave
> Runs in parallel where possible. ALL must APPROVE. Surface results and wait for the user's explicit okay before declaring implementation complete.
- [ ] F1. Plan compliance audit
  - Verify every todo artifact exists, every out-of-scope item stayed out, and no build command was run.
- [ ] F2. Code quality review
  - Review changed files for layering: data contract, reducer, renderer, widget, scorer, persistence, and styles stay separated.
- [ ] F3. Real manual QA
  - Browser-drive the lesson, capture screenshots/logs for initial, select, correct, incorrect, hint, reset, reload-persist, and mobile layout.
- [ ] F4. Scope fidelity
  - Confirm the implementation remains first-lesson-only and does not introduce Perseus parser/dynamic registry/backend/multi-lesson architecture.

## Commit Strategy
- Do not auto-commit unless the user asks.
- Preferred commit sequence:
  1. `feat(learning): add first lesson data contract`
  2. `test(learning): add learning logic test harness`
  3. `feat(learning): score fraction area selections`
  4. `feat(learning): add runtime reducer and events`
  5. `feat(learning): add SVG fraction area widget`
  6. `feat(learning): wire first lesson runtime`
  7. `feat(learning): persist lesson session state`
  8. `feat(learning): complete lesson feedback flow`
  9. `fix(learning): harden SVG lesson accessibility`
- If committed, final commit footer should include:
  `Plan: .omo/plans/learning-system-implementation.md`

## Success Criteria
- The plan exists at `.omo/plans/learning-system-implementation.md`.
- The first lesson implementation will be driven by explicit seed data, not hidden component constants.
- The first lesson accepts all three valid one-third column selections.
- The implementation plan keeps Perseus inspiration minimal: data contract, input map, renderer bridge, scorer/validator, runtime shell.
- The implementation plan excludes full parser, editor, dynamic registry, backend, KAS, and extra drawing libraries.
- The plan specifies TDD for pure logic, Browser QA for the real UI, typecheck, and no build.
- Every todo has references, acceptance criteria, QA scenarios, evidence paths, and commit guidance.

## Planning Gap Audit
- Gap checked: user requested JS library investigation. Resolution: plan recommends native SVG + React reducer, documents D3 as later-only, and excludes canvas/SVG libraries for lesson 1.
- Gap checked: ref-prototype only accepts the left region. Resolution: plan explicitly accepts left, middle pair, and right pair because the concept explanation says any vertical third is valid.
- Gap checked: first problem data may be missing. Resolution: T1 creates `combiningPartsLesson` with region geometry, correct selections, hint, explanation, and widget options.
- Gap checked: user said not to run build. Resolution: build command is excluded from verification and final QA.
- Gap checked: accessibility risk for SVG interaction. Resolution: T11 adds keyboard and ARIA acceptance criteria, plus evidence.
- Gap checked: current dirty worktree. Resolution: plan notes `.codex-logs` as unrelated runtime log churn; execution must avoid overwriting unrelated changes.
