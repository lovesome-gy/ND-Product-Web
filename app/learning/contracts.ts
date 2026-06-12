export type LearningWidgetId = string;

export type RegionId =
  | "left-column"
  | "middle-top"
  | "middle-bottom"
  | "right-top"
  | "right-bottom";

export type LearningBlock =
  | {
      readonly kind: "paragraph";
      readonly id: string;
      readonly text: string;
    }
  | {
      readonly kind: "widget";
      readonly id: string;
      readonly widgetId: LearningWidgetId;
    };

export type LearningRendererData = {
  readonly blocks: readonly LearningBlock[];
};

export type FractionAreaRegionShape =
  | {
      readonly kind: "rect";
      readonly x: number;
      readonly y: number;
      readonly width: number;
      readonly height: number;
    }
  | {
      readonly kind: "polygon";
      readonly points: readonly string[];
    };

export type FractionAreaRegion = {
  readonly id: RegionId;
  readonly label: string;
  readonly shape: FractionAreaRegionShape;
};

export type FractionAreaSelectOptions = {
  readonly viewBox: string;
  readonly regions: readonly FractionAreaRegion[];
  readonly correctSelections: readonly (readonly RegionId[])[];
};

export type LearningWidget = {
  readonly type: "fraction-area-select";
  readonly id: LearningWidgetId;
  readonly options: FractionAreaSelectOptions;
};

export type LearningItem = {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly renderer: LearningRendererData;
  readonly widgets: Readonly<Record<LearningWidgetId, LearningWidget>>;
  readonly feedback: {
    readonly empty: string;
    readonly incorrect: string;
    readonly hint: string;
    readonly explanation: readonly string[];
    readonly correct: readonly string[];
  };
};

export type FractionAreaSelectInput = {
  readonly kind: "fraction-area-select";
  readonly regionIds: readonly string[];
};

export type UserInput = FractionAreaSelectInput;

export type UserInputMap = Readonly<Record<LearningWidgetId, UserInput>>;

export type ValidationStatus = "empty" | "invalid" | "incorrect" | "correct";

export type ValidationResult = {
  readonly status: ValidationStatus;
  readonly message: string;
  readonly invalidRegionIds: readonly string[];
};

export type ScoreResult = {
  readonly status: ValidationStatus;
  readonly earned: number;
  readonly total: number;
  readonly message: string;
  readonly invalidRegionIds: readonly string[];
};

export type LearningPhase =
  | "answering"
  | "hint-open"
  | "submitted-correct"
  | "submitted-incorrect"
  | "skipped"
  | "explanation-open"
  | "completed";

export type AttemptEventType =
  | "problem_started"
  | "input_changed"
  | "answer_submitted"
  | "answer_correct"
  | "answer_incorrect"
  | "hint_opened"
  | "retry_started"
  | "skipped"
  | "explanation_opened"
  | "concept_confirmed"
  | "start_over"
  | "session_restored";

export type AttemptEvent = {
  readonly type: AttemptEventType;
  readonly lessonId: string;
  readonly widgetId?: LearningWidgetId;
  readonly resultStatus?: ValidationStatus;
};

export type LearningState = {
  readonly version: 1;
  readonly lessonId: string;
  readonly phase: LearningPhase;
  readonly userInput: UserInputMap;
  readonly events: readonly AttemptEvent[];
  readonly lastResult: ScoreResult | null;
  readonly attemptCount: number;
};
