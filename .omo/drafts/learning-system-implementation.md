# NerdMath Learning System Implementation Draft

## Mode And Scope

- Skill: `ulw-plan`, because the user explicitly requested `[$omo:ulw-plan]` and asked for an implementation plan.
- Related skills considered:
  - `superpowers:writing-plans`: relevant to plan quality, but `ulw-plan` is the controlling workflow and plan template.
  - `superpowers:verification-before-completion`: relevant after final plan generation; current phase is pre-approval interview.
  - `product-design:get-context`: not used; the request is implementation planning grounded in existing docs/prototype, not a new design brief.
- Tier: HEAVY. Justification: learning system touches new domain model, state machine, interaction components, session progress storage, and browser QA across the primary learning surface.
- Planner constraint: write only `.omo/drafts/*` before user approval; no product code edits.
- Subagent note: `ulw-plan` recommends research agents, but available `multi_agent_v1.spawn_agent` policy restricts spawning unless the user explicitly asks for sub-agents/delegation. This draft uses direct read-only exploration instead.

## User Request

- Initial request: "학습시스템 구현계획세워봐. css는 현 디렉터리의 디자인 토큰값을 seed 로"
- Revised request: "해당 데이터 계약, 아키텍쳐 레이어, 동적 런타임 흐름을 벤치마킹할거야. 첫 레슨구현이니까 과도하지 않는 선에서 계획을 수립을 다시해봐"
- Referenced inputs:
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/nerdmath-learning-system.md`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_HOW_REPORT.md`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/REACT_MULTI_SELECT_HOW_REPORT.md`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_ARCHITECTURE_BLUEPRINT.md`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_CALLCHAIN_TRACES.md`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/docs/PERSEUS_DATA_CONTRACT_REPORT.md`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/ref-prototype/app/components/LessonScreen.tsx`
  - `C:/Users/kwonu/Desktop/workspace/nerdmath/ref-prototype/app/components/LessonScreen.module.css`
  - current workspace `C:/Users/kwonu/Desktop/workspace/nerdmath/ND-Product-Web`

## Repository Findings

- Current app is a minimal Next app with only `app/layout.tsx`, `app/page.tsx`, `app/page.module.css`, and `app/globals.css`; there are no first-party tests or existing test runner config.
- `package.json` scripts include `dev`, `build`, `start`, and `typecheck`; dependencies are Next, React, React DOM, and `react-icons`.
- `tsconfig.json` has `strict: true`.
- Current homepage is a static product shell with Korean copy, a side rail, focus cards, static path nodes, and static fraction preview.
- Current dirty worktree note from `git status`: branch `devlop...origin/devlop [ahead 1]`; modified `.codex-logs/npm-run-dev-3001-restart.out.log`. Treat as unrelated runtime log churn unless user wants cleanup.

## Learning System Requirements From Document

- Theme: students discover structure through manipulation; every attempt is learning data; correct answers connect to concepts; incorrect answers lead to retry or skip/explanation loop.
- Required epics:
  - Problem understanding and answer attempts.
  - Concept connection after correct answers.
  - Hint question and retry after incorrect answers.
  - Skip and explanation view.
  - Learning state recording and next problem connection.
- Input modes required by US-01: `numeric`, `choice`, `text-short`, and `manipulation`.
- Core flow: problem presented -> attempt -> submit/judge -> correct concept connection or wrong hint/retry/skip -> learning state record.
- MVP persistence requirement: at least session-level preservation.

## Reference Prototype Findings

- `ref-prototype/app/page.tsx` owns screen state, selected parts, checked state, hint modal, and correctness derivation.
- `LessonScreen.tsx` is a client interaction surface with:
  - side chat/help rail,
  - progress track and score area,
  - clickable fraction parts,
  - reset action,
  - disabled check button until an answer exists,
  - correct/incorrect feedback via parent-provided `lessonPrompt`.
- Reference lesson CSS uses a full-screen 450px side rail and large fixed lesson card.
- For current app, use the interaction pattern, not raw CSS values, because user asked current directory design tokens as seed.

## Current Design Token Seed

- `app/globals.css` seed tokens:
  - `--background: #f6f8fc`
  - `--surface: #ffffff`
  - `--surface-muted: #eef3ff`
  - `--line: #dce4f2`
  - `--text: #111827`
  - `--muted: #647084`
  - `--blue: #4f73f6`
  - `--blue-strong: #2f57df`
  - `--green: #21b96b`
  - `--amber: #ffb020`
  - `--shadow: 0 18px 45px rgba(36, 48, 78, 0.1)`
- `app/page.module.css` current patterns:
  - 248px left rail, full-height shell.
  - 8px card/button radius.
  - restrained blue/green/amber status palette.
  - panel grid using `pathPanel`, `lessonPanel`, `focusGrid`.
- Plan should add any new lesson tokens as aliases/extensions from the current seed, not import ref-prototype's `--ink`, `--soft`, `--blue-dark`, or large-radius style wholesale.

## Recommended Implementation Shape

- Keep Next App Router and current `app` entry.
- Benchmark Perseus at the responsibility-boundary level only:
  - renderer-shaped first lesson data,
  - widget-id keyed input map,
  - widget UI separated from validation/scoring,
  - runtime shell owning submit/check, feedback, hints, retry/skip/explanation, event log, and session restore.
- Do NOT clone Perseus wholesale for lesson 1:
  - no Markdown/snowman parser,
  - no external dynamic package registry,
  - no editor/authoring surface,
  - no KAS/math-input/expression system,
  - no multi-widget nested renderer until a second lesson needs it.
- Split the learning system into:
  - `learning/contracts`: item/renderer/widget/input/event/result TypeScript types plus seed lesson data,
  - `learning/runtime`: pure reducer and session restore/persist helpers,
  - `learning/scoring`: first widget validator/scorer for fraction area selection,
  - `learning/components`: runtime shell, lightweight renderer, and `fraction-area-select` widget UI,
  - `app/page.tsx`: entry surface/navigation from current static product shell into the first lesson.
- Use in-memory React state plus `sessionStorage` for MVP persistence unless the user wants persistence excluded.
- Add tests-after or TDD based on user decision. Recommended: TDD for contract/reducer/scorer and Browser QA for the learning surface.

## Perseus Benchmark Findings To Fold Into The Plan

- Data contract:
  - Perseus `PerseusRenderer` centers on `content`, `widgets`, and `images`; widget markers in `content` must match `widgets` map keys. Evidence: `PERSEUS_DATA_CONTRACT_REPORT.md:70-116`.
  - Learner input is stored in a widget-id keyed `UserInputMap`; input carries no rubric/correctness. Evidence: `PERSEUS_DATA_CONTRACT_REPORT.md:189-218`.
  - Invariants: marker id exists in widgets map, input id follows widget id, widget type selects UI/scorer, options are shared by UI and scorer, hints are render data, scoring is data + input. Evidence: `PERSEUS_DATA_CONTRACT_REPORT.md:417-428`.
- Architecture layers:
  - Perseus separates schema, markdown, renderer, widget container, widget UI, input map manager, scorer/validator, and runtime shell. Evidence: `PERSEUS_ARCHITECTURE_BLUEPRINT.md:41-54`.
  - Renderer routes widget input upward and should not own final feedback/scoring policy. Evidence: `PERSEUS_ARCHITECTURE_BLUEPRINT.md:114-124`.
  - Runtime shell owns submit/check lifecycle, hints, feedback, persistence/logging hooks. Evidence: `PERSEUS_ARCHITECTURE_BLUEPRINT.md:241-253`.
- Runtime callchain:
  - Representative path is content JSON -> shell -> input manager -> renderer -> widget -> input map -> validation/scoring -> shell lifecycle. Evidence: `PERSEUS_CALLCHAIN_TRACES.md:22-38`.
  - Widget emits input, renderer wraps it with widget id, input manager merges it; correctness is not calculated at the UI event. Evidence: `PERSEUS_CALLCHAIN_TRACES.md:160-205`.
  - Validation before scoring distinguishes empty/invalid from incorrect. Evidence: `PERSEUS_CALLCHAIN_TRACES.md:446-466`.
- Controlled interaction pattern:
  - `react-multi-select` keeps selected values outside the component and emits new selected arrays upward. Evidence: `REACT_MULTI_SELECT_HOW_REPORT.md:1-31`, `REACT_MULTI_SELECT_HOW_REPORT.md:259-272`.
  - Apply this to `fraction-area-select`: widget receives selected part ids from `userInputMap[widgetId]`, emits a new selected array, and never mutates lesson/runtime state directly.

## First-Lesson Minimal Architecture Decision

- Use a first-lesson contract shaped like this, with exact names finalized in the plan:
  - `LearningItem`: `id`, `title`, `question`, `hints`, `explanation`, `conceptConnection`.
  - `LearningRendererData`: `blocks` instead of Markdown string for lesson 1, plus `widgets`.
  - `LearningWidget`: `{ type: "fraction-area-select"; options: FractionAreaSelectOptions }`.
  - `UserInputMap`: `{ [widgetId]: WidgetUserInput }`.
  - `AttemptEvent`: `problem_started`, `input_changed`, `answer_submitted`, `answer_correct`, `answer_incorrect`, `hint_opened`, `retry_started`, `skipped`, `explanation_opened`, `concept_confirmed`.
  - `ScoreResult`: `empty | invalid | incorrect | correct`, with optional message and concept connection.
- Use `blocks` rather than `content` string + parser because lesson 1 only needs a fixed prompt plus one fraction widget. This keeps the Perseus contract idea without building a parser too early.
- Use a static object/function registry local to the first widget:
  - `widgetRenderers["fraction-area-select"]`
  - `widgetValidators["fraction-area-select"]`
  - `widgetScorers["fraction-area-select"]`
  This preserves UI/scorer separation without creating a plugin system.
- Runtime shell owns:
  - current item id,
  - user input map,
  - attempt phase,
  - hint/explanation visibility,
  - event log,
  - `sessionStorage` load/save.

## Screen-Specific Problem Data For `Combining Parts`

- The first problem should be explicit data, not implicit component constants:
  - `id`: `5nf-combining-parts-one-third`
  - `title`: `Combining Parts`
  - `prompt`: `Color 1/3 of the shape.`
  - `target`: one of three equal columns of the square
  - `widgetId`: `fraction-area-select 1`
  - `widgetType`: `fraction-area-select`
  - `shape`: `square`
  - `viewBox`: `0 0 300 300`
  - `regions`:
    - `left-column`: rectangle/polygon covering x `0..100`, area unit `2`, column group `left`
    - `middle-top`: rectangle covering x `100..200`, y `0..150`, area unit `1`, column group `middle`
    - `middle-bottom`: rectangle covering x `100..200`, y `150..300`, area unit `1`, column group `middle`
    - `right-top`: triangle in right column, area unit `1`, column group `right`
    - `right-bottom`: triangle in right column, area unit `1`, column group `right`
  - `correctSelections`: `[["left-column"], ["middle-top", "middle-bottom"], ["right-top", "right-bottom"]]`
  - `hint`: `한 세로 기둥 전체가 세 조각 중 하나와 같은 넓이인지 살펴보세요.`
  - `conceptConnection`: user-provided text, normalized:
    - `The fraction 1/3 means "one of three equal parts."`
    - `Notice how the square is split into three vertical columns of the same size. Since each column covers the same area, shading any one of them gives you exactly 1/3.`
    - `Does that make sense?`
- Important correction vs ref-prototype:
  - The ref-prototype currently treats only `["left"]` as correct.
  - The user-provided explanation says any one of the three equal vertical columns is `1/3`.
  - Therefore the data contract should allow three correct groups: left column, both middle rectangles, or both right triangles.

## Component Internal Logic To Plan

- Runtime shell:
  - initializes `UserInputMap` from problem data,
  - dispatches `problem_started`,
  - owns `attemptPhase`: `idle | answering | submitted-correct | submitted-incorrect | hint | explanation | completed | skipped`,
  - handles `CHECK`, `START_OVER`, `OPEN_HINT`, `RETRY`, `SKIP`, `OPEN_EXPLANATION`, `CONFIRM_CONCEPT`,
  - appends `AttemptEvent` for every meaningful action,
  - persists/restores session state.
- Lightweight renderer:
  - receives `LearningRendererData.blocks` and `widgets`,
  - renders text/prompt blocks,
  - resolves widget by `widget.type`,
  - passes `widgetId`, `options`, `userInputMap[widgetId]`, and `onUserInput(widgetId, nextInput)` down,
  - does not score and does not own feedback policy.
- `FractionAreaSelectWidget`:
  - receives `selectedRegionIds` from user input,
  - renders SVG with one interactive region per region data item,
  - emits a new selected id array on click/keyboard activation,
  - supports `singleColumnMode` by toggling a whole column group when the learner clicks any piece in that group, or supports raw region toggles and lets scorer accept grouped regions. Recommended for this screen: raw region toggles, because the visual shows subparts and student can discover that two half-pieces make one column.
  - exposes `aria-pressed`, `tabIndex`, and keyboard activation for each region.
  - separates selected fill, hover/focus outline, and correct glow.
- Validator:
  - returns `empty` if no region selected,
  - returns `invalid` only for unknown region ids or ids not present in the problem data,
  - otherwise allows scoring.
- Scorer:
  - normalizes selected ids by sorting,
  - compares against normalized `correctSelections`,
  - returns `correct` for left column, middle-top + middle-bottom, or right-top + right-bottom,
  - returns `incorrect` for partial columns, mixed pieces, or too many pieces.
- Feedback logic:
  - empty: keep check disabled or show "먼저 한 영역을 색칠해 보세요."
  - incorrect first/second attempts: show hint question, not answer,
  - after repeated miss: show `스킵 + 해설 보기`,
  - correct: show the concept connection text and a `다음`/`이해했어요` action.

## JS Library Investigation

- Recommended: no new drawing library for the first lesson.
  - Native SVG is enough because the shape is static polygons/rectangles in a fixed `viewBox`.
  - MDN documents `<polygon>` as taking point pairs via `points`, which fits the right-column triangles and any future polygonal regions.
  - MDN documents SVG `pointer-events` for making SVG elements pointer targets, which covers click/tap hit areas.
  - React `useReducer` is a good fit because React docs describe it as moving state update logic out of event handlers into a reducer function; this matches runtime shell lifecycle actions.
- Possible later library, not first lesson:
  - `d3-polygon` can compute polygon area/centroid if future authoring needs automatic area verification or labels.
  - Do not add it now: this first lesson can store `areaUnit`/`correctSelections` directly in data, which is simpler and more testable.
- Avoid for now:
  - Canvas/Konva/Fabric: unnecessary for static selectable regions; adds dependency and accessibility burden.
  - SVG.js: useful for imperative SVG construction, but React can declaratively render these static shapes.
  - React Flow / diagram libraries: wrong domain; the shape is not a node graph.

## Visual States From User Images

- Image #1: initial state, white square, black outer border and internal partition lines, `Start over` visible but visually muted.
- Image #2: selected/correct-looking state, left vertical column filled yellow.
- Image #3: focused/active/correct state, shape outline and vertical region boundaries glow teal while selected left column remains yellow.
- Plan should define these as explicit CSS states:
  - `unselected`
  - `selected`
  - `hovered`
  - `focused`
  - `submittedCorrect`
  - `submittedIncorrect`
  - `disabledReset`

## Explicitly Out Of Scope For First Lesson

- Full Perseus Markdown parser or `[[☃ type n]]` syntax.
- Nested renderer content inside radio choices/hints.
- Authoring/editor layer.
- Backend persistence/API.
- Multiple lessons or adaptive recommendation engine.
- Expression/numeric KAS-style scoring.
- Importing or depending on the old `react-multi-select` package.
- Build verification, unless user reverses prior "빌드는 확인하지마".

## Open Decisions For User

1. Scope of MVP:
   - Recommended: one complete 5.NF manipulation lesson with Perseus-inspired minimal contracts and only `fraction-area-select` implemented.
   - Broader: add dormant type contracts for `numeric`, `choice`, and `text-short` now.
   - Narrower: manipulation-only UI with no generalized widget contract yet.

2. Persistence:
   - Recommended: session-level persistence via `sessionStorage`, matching document AC-5 for MVP.
   - Alternative: in-memory only for prototype speed.
   - Defer backend/API entirely unless explicitly requested.

3. Test strategy:
   - Recommended: TDD for pure contract/reducer/scorer logic, tests-after for UI wiring, plus Browser manual QA.
   - Alternative: tests-after only.
   - Alternative: no automated tests, Browser manual QA only.

## Intended Plan If Approved

- Produce one `.omo/plans/learning-system-implementation.md`.
- Plan will include implementation waves:
  1. Establish minimal Perseus-inspired contracts and seed first lesson data.
  2. Add pure runtime reducer, event log, validation, and scoring for `fraction-area-select`.
  3. Build lightweight renderer and controlled widget bridge.
  4. Build lesson runtime shell and navigation from current homepage.
  5. Add feedback, hint, retry, skip, explanation, and concept connection states.
  6. Add session persistence and progress reflection.
  7. Apply current-token-seeded CSS modules.
  8. Add tests and Browser QA evidence scenarios.
- Build verification will be excluded unless user reverses prior "빌드는 확인하지마"; typecheck and browser QA can remain.

## Approval Gate Brief

What exploration established:

- Current app is a small App Router surface with no first-party tests; plan must include minimal test setup only if automated tests are approved.
- Learning system doc requires a full attempt loop: attempt input, validation/scoring, correct concept connection, wrong hint/retry, skip/explanation, and state record.
- Perseus benchmark should be structural, not literal: copy layer responsibilities, not full Markdown parser/editor/package architecture.
- First lesson should use current design tokens as source of truth and reference prototype only for interaction shape.
- User screenshots establish the exact first interaction: `Combining Parts`, prompt `Color 1/3 of the shape.`, selectable partitioned square, yellow selected fill, teal focus/correct outline, muted reset.
- User explanation establishes that any full vertical third is valid, not only the left column.
- JS library investigation recommends native SVG + React reducer, with no new drawing library for lesson 1.

Recommended defaults if user approves without amendments:

- Scope: one complete 5.NF manipulation lesson using minimal Perseus-inspired contracts and implemented `fraction-area-select` only.
- Contract shape: `LearningItem` with renderer-shaped `question`, `hints`, `explanation`, and `conceptConnection`; `LearningRendererData.blocks + widgets` instead of Markdown parser.
- Initial problem data: define the five visible regions and accept three correct groups: left column, middle top+bottom, right top+bottom.
- Component logic: controlled SVG widget emits selected ids; runtime shell owns lifecycle; validator/scorer remain pure functions outside UI.
- Runtime shape: `UserInputMap`, pure reducer, event log, validator, scorer, controlled widget, sessionStorage persistence.
- Styling: extend `app/globals.css` tokens; do not import ref-prototype CSS values wholesale.
- Verification: TDD for pure contract/reducer/scorer; UI wiring verified after implementation with Browser QA. Do not run build.

Waiting for explicit user approval before writing `.omo/plans/learning-system-implementation.md`.
