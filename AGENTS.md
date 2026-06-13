# PROJECT KNOWLEDGE BASE

**Generated:** 2026-06-13T00:03:12+09:00
**Commit:** cc44042
**Branch:** devlop

## OVERVIEW
NerdMath product web workspace: a small Next.js App Router app for learner dashboard flow and one fixed interactive lesson workspace. Core stack: Next.js 15, React 19, strict TypeScript, CSS modules, `react-icons/fa`.

## STRUCTURE
```
ND-Product-Web/
|-- app/                  # Next App Router shell and product UI
|   |-- learning/         # Lesson contracts, data, runtime, scoring, UI
|   |-- globals.css       # Shared design tokens
|   |-- page.module.css   # Dashboard/page shell styling
|   `-- page.tsx          # `/` route, renders LearningHome
|-- tests/learning/       # Node test entry for learning domain
|-- tsconfig.learning-tests.json
|-- package.json
`-- README.md
```

Generated/workflow paths exist and are not product source: `.next/`, `.npm-cache/`, `.tmp-learning-tests/`, `.codex-logs/`, `.omo/evidence/`.

## WHERE TO LOOK
| Task | Location | Notes |
| --- | --- | --- |
| Route entry and app shell | `app/page.tsx`, `app/layout.tsx` | Single visible route: `/` |
| Dashboard and lesson entry | `app/learning/components/LearningHome.tsx` | Client component switches dashboard/lesson view |
| Learning data contract | `app/learning/contracts.ts` | Types are the source of domain shape |
| First lesson seed | `app/learning/lessons/combiningParts.ts` | `Combining Parts`, `fraction-area-select 1` |
| Runtime state | `app/learning/runtime/reducer.ts` | Reducer, events, restore guard |
| Scoring | `app/learning/scoring/fractionAreaSelect.ts` | Pure validation/scoring only |
| Interactive widget | `app/learning/components/FractionAreaSelectWidget.tsx` | Native SVG, keyboard and ARIA handling |
| Lesson tests | `tests/learning/learning.test.ts` | Node `test` assertions after TS emit |

## CODE MAP
| Symbol | Type | Location | Role |
| --- | --- | --- | --- |
| `LearningHome` | component | `app/learning/components/LearningHome.tsx` | Dashboard/lesson switch and path preview |
| `LessonRuntime` | component | `app/learning/components/LessonRuntime.tsx` | Dispatches learner actions and session persistence |
| `LearningRenderer` | component | `app/learning/components/LearningRenderer.tsx` | Renders lesson blocks and widget bridge |
| `FractionAreaSelectWidget` | component | `app/learning/components/FractionAreaSelectWidget.tsx` | Controlled SVG region selector |
| `combiningPartsLesson` | data | `app/learning/lessons/combiningParts.ts` | First lesson seed data |
| `learningReducer` | function | `app/learning/runtime/reducer.ts` | Learning phase transitions and event log |
| `restoreLearningState` | function | `app/learning/runtime/reducer.ts` | Validates serialized session state |
| `scoreFractionAreaSelect` | function | `app/learning/scoring/fractionAreaSelect.ts` | Serializable scoring result |

LSP note: TypeScript LSP is not installed in this environment; map above comes from static source scan.

## CONVENTIONS
- Keep product code TypeScript-first. `tsconfig.json` has `strict: true`, `allowJs: false`, `moduleResolution: "bundler"`, and `jsx: "preserve"`.
- Use Next App Router files directly under `app/`; do not add route segments unless product navigation needs them.
- Keep learning domain layers separate: data/contracts, pure scorer, reducer/runtime, renderer/widget, styles.
- Use CSS modules for page/lesson styling and shared color tokens from `app/globals.css`.
- Current icon set is `react-icons/fa`; follow it unless replacing the design system intentionally.
- User-facing copy is mixed Korean UI with English math explanation text in lesson feedback.

## ANTI-PATTERNS (THIS PROJECT)
- Do not run `npm run build` unless the user explicitly asks; prior project plan says use typecheck/test/browser QA instead.
- Do not clone Perseus wholesale or add Markdown widget parsing, dynamic plugin registries, editor tools, backend persistence, KAS/expression scoring, or multi-lesson adaptive logic for this first lesson.
- Do not add Konva, Fabric, SVG.js, React Flow, D3, canvas, or external geometry libraries for the current fraction-area widget.
- Do not encode correctness inside learner input. Correct answers belong in lesson data and scoring logic.
- Do not couple UI components to scoring except through runtime dispatch/results.
- Do not weaken or skip tests to pass verification.
- Do not commit generated outputs from `.next/`, `.tmp-learning-tests/`, `.npm-cache/`, or `.codex-logs/`.

## COMMANDS
```bash
npm run dev
npm run typecheck
npm run test:learning
```

`npm run test:learning` deletes `.tmp-learning-tests`, compiles `app/learning/**/*.ts` plus `tests/learning/**/*.ts` with `tsconfig.learning-tests.json`, then runs Node against emitted JS.

## NOTES
- `README.md` says the reference implementation lives locally at `../ref-prototype`; use it as reference only, not wholesale source.
- `.npmrc` sets npm cache to `.npm-cache`.
- Worktree may include `.omo/` planning/evidence artifacts and `.codex-logs/` runtime logs from prior agent work. Treat them as workflow context unless the user asks to modify them.
