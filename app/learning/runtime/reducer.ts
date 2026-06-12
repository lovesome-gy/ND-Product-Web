import type {
  AttemptEvent,
  FractionAreaSelectInput,
  FractionAreaSelectOptions,
  LearningItem,
  LearningState,
  LearningWidgetId,
  ScoreResult,
  UserInput,
} from "../contracts";
import { scoreFractionAreaSelect } from "../scoring/fractionAreaSelect";

export type LearningAction =
  | {
      readonly type: "INPUT_CHANGED";
      readonly widgetId: LearningWidgetId;
      readonly input: UserInput;
    }
  | { readonly type: "CHECK" }
  | { readonly type: "START_OVER" }
  | { readonly type: "OPEN_HINT" }
  | { readonly type: "RETRY" }
  | { readonly type: "SKIP" }
  | { readonly type: "OPEN_EXPLANATION" }
  | { readonly type: "CONFIRM_CONCEPT" }
  | { readonly type: "RESTORE_SESSION"; readonly state: LearningState };

const defaultWidgetId = "fraction-area-select 1";

const event = (
  lessonId: string,
  type: AttemptEvent["type"],
  detail: Omit<AttemptEvent, "lessonId" | "type"> = {},
): AttemptEvent => ({
  lessonId,
  type,
  ...detail,
});

export function createInitialLearningState(lesson: LearningItem): LearningState {
  return {
    version: 1,
    lessonId: lesson.id,
    phase: "answering",
    userInput: {},
    events: [event(lesson.id, "problem_started")],
    lastResult: null,
    attemptCount: 0,
  };
}

const getFractionAreaSelectOptions = (lesson: LearningItem): FractionAreaSelectOptions => {
  const widget = lesson.widgets[defaultWidgetId];
  return widget.options;
};

const scoreInput = (lesson: LearningItem, input: UserInput | undefined): ScoreResult => {
  if (!input || input.kind !== "fraction-area-select") {
    return {
      status: "empty",
      earned: 0,
      total: 1,
      message: "No region selected.",
      invalidRegionIds: [],
    };
  }

  return scoreFractionAreaSelect(getFractionAreaSelectOptions(lesson), input);
};

const isPersistedFractionInput = (input: unknown): input is FractionAreaSelectInput => {
  if (typeof input !== "object" || input === null) {
    return false;
  }

  if (!("kind" in input) || input.kind !== "fraction-area-select") {
    return false;
  }

  if (!("regionIds" in input) || !Array.isArray(input.regionIds)) {
    return false;
  }

  return input.regionIds.every((regionId) => typeof regionId === "string");
};

const isLearningState = (value: unknown, lesson: LearningItem): value is LearningState => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (!("version" in value) || value.version !== 1) {
    return false;
  }

  if (!("lessonId" in value) || value.lessonId !== lesson.id) {
    return false;
  }

  if (!("userInput" in value) || typeof value.userInput !== "object" || value.userInput === null) {
    return false;
  }

  const storedInput = Object.entries(value.userInput).find(
    ([widgetId]) => widgetId === defaultWidgetId,
  )?.[1];
  return storedInput === undefined || isPersistedFractionInput(storedInput);
};

export function learningReducer(
  lesson: LearningItem,
  state: LearningState,
  action: LearningAction,
): LearningState {
  switch (action.type) {
    case "INPUT_CHANGED":
      return {
        ...state,
        phase: "answering",
        userInput: {
          ...state.userInput,
          [action.widgetId]: action.input,
        },
        events: [
          ...state.events,
          event(state.lessonId, "input_changed", { widgetId: action.widgetId }),
        ],
      };
    case "CHECK": {
      const result = scoreInput(lesson, state.userInput[defaultWidgetId]);
      const isCorrect = result.status === "correct";
      const submittedEvent = event(state.lessonId, "answer_submitted", {
        widgetId: defaultWidgetId,
        resultStatus: result.status,
      });
      const resultEvent = event(state.lessonId, isCorrect ? "answer_correct" : "answer_incorrect", {
        widgetId: defaultWidgetId,
        resultStatus: result.status,
      });

      return {
        ...state,
        phase: isCorrect ? "submitted-correct" : "submitted-incorrect",
        lastResult: result,
        attemptCount: state.attemptCount + 1,
        events: [...state.events, submittedEvent, resultEvent],
      };
    }
    case "START_OVER":
      return {
        ...state,
        phase: "answering",
        userInput: {},
        lastResult: null,
        events: [...state.events, event(state.lessonId, "start_over")],
      };
    case "OPEN_HINT":
      return {
        ...state,
        phase: "hint-open",
        events: [...state.events, event(state.lessonId, "hint_opened")],
      };
    case "RETRY":
      return {
        ...state,
        phase: "answering",
        events: [...state.events, event(state.lessonId, "retry_started")],
      };
    case "SKIP":
      return {
        ...state,
        phase: "skipped",
        events: [...state.events, event(state.lessonId, "skipped")],
      };
    case "OPEN_EXPLANATION":
      return {
        ...state,
        phase: "explanation-open",
        events: [...state.events, event(state.lessonId, "explanation_opened")],
      };
    case "CONFIRM_CONCEPT":
      return {
        ...state,
        phase: "completed",
        events: [...state.events, event(state.lessonId, "concept_confirmed")],
      };
    case "RESTORE_SESSION":
      return {
        ...action.state,
        events: [...action.state.events, event(action.state.lessonId, "session_restored")],
      };
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}

export function restoreLearningState(lesson: LearningItem, serialized: string | null): LearningState {
  if (serialized === null) {
    return createInitialLearningState(lesson);
  }

  try {
    const parsed: unknown = JSON.parse(serialized);

    if (!isLearningState(parsed, lesson)) {
      return createInitialLearningState(lesson);
    }

    return learningReducer(lesson, parsed, { type: "RESTORE_SESSION", state: parsed });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return createInitialLearningState(lesson);
    }

    throw error;
  }
}
