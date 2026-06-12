"use client";

import { useEffect, useReducer, useState } from "react";
import { FaCheck, FaRegLightbulb, FaRedo } from "react-icons/fa";
import type { LearningItem, UserInput } from "../contracts";
import {
  createInitialLearningState,
  learningReducer,
  restoreLearningState,
} from "../runtime/reducer";
import { LearningRenderer } from "./LearningRenderer";
import styles from "./LessonExperience.module.css";

type LessonRuntimeProps = {
  readonly lesson: LearningItem;
  readonly onExit: () => void;
};

const sessionKey = "nerdmath:learning-session:v1";

const phaseText = (phase: string): string => {
  switch (phase) {
    case "answering":
      return "풀이 중";
    case "hint-open":
      return "힌트 확인";
    case "submitted-correct":
      return "정답";
    case "submitted-incorrect":
      return "다시 시도";
    case "skipped":
      return "건너뜀";
    case "explanation-open":
      return "해설 확인";
    case "completed":
      return "완료";
    default:
      return "풀이 중";
  }
};

export function LessonRuntime({ lesson, onExit }: LessonRuntimeProps) {
  const [state, dispatch] = useReducer(
    (currentState: ReturnType<typeof createInitialLearningState>, action) =>
      learningReducer(lesson, currentState, action),
    lesson,
    createInitialLearningState,
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const selectedInput = state.userInput["fraction-area-select 1"];
  const hasSelection = (selectedInput?.regionIds.length ?? 0) > 0;
  const isSubmittedCorrect = state.phase === "submitted-correct" || state.phase === "completed";

  useEffect(() => {
    dispatch({
      type: "RESTORE_SESSION",
      state: restoreLearningState(lesson, window.sessionStorage.getItem(sessionKey)),
    });
    setIsHydrated(true);
  }, [lesson]);

  useEffect(() => {
    if (isHydrated) {
      window.sessionStorage.setItem(sessionKey, JSON.stringify(state));
    }
  }, [isHydrated, state]);

  const feedback =
    state.phase === "submitted-correct" || state.phase === "completed"
      ? lesson.feedback.correct
      : state.phase === "hint-open"
        ? [lesson.feedback.hint]
        : state.phase === "submitted-incorrect"
          ? [lesson.feedback.incorrect]
          : state.phase === "skipped" || state.phase === "explanation-open"
            ? lesson.feedback.explanation
            : [];

  return (
    <section className={styles.lessonSurface} aria-label={`${lesson.title} lesson`}>
      <header className={styles.lessonHeader}>
        <button className={styles.ghostButton} onClick={onExit} type="button">
          대시보드
        </button>
        <div>
          <p>수업 작업 공간</p>
          <h2>{lesson.title}</h2>
        </div>
        <span className={styles.phaseBadge}>{phaseText(state.phase)}</span>
      </header>

      <LearningRenderer
        isSubmittedCorrect={isSubmittedCorrect}
        lesson={lesson}
        onUserInput={(widgetId, input: UserInput) =>
          dispatch({ type: "INPUT_CHANGED", widgetId, input })
        }
        userInput={state.userInput}
      />

      {feedback.length > 0 ? (
        <aside className={styles.feedbackPanel} aria-live="polite">
          {feedback.map((line) => (
            <p key={line}>{line}</p>
          ))}
          {state.phase === "submitted-correct" ? (
            <button
              className={styles.primaryButton}
              onClick={() => dispatch({ type: "CONFIRM_CONCEPT" })}
              type="button"
            >
              <FaCheck />
              이해했어요
            </button>
          ) : null}
        </aside>
      ) : null}

      <footer className={styles.lessonActions}>
        <button
          className={styles.secondaryButton}
          onClick={() => dispatch({ type: "START_OVER" })}
          type="button"
        >
          <FaRedo />
          처음부터
        </button>
        <button
          className={styles.secondaryButton}
          onClick={() => dispatch({ type: "OPEN_HINT" })}
          type="button"
        >
          <FaRegLightbulb />
          힌트
        </button>
        {state.phase === "submitted-incorrect" || state.phase === "hint-open" ? (
          <button
            className={styles.secondaryButton}
            onClick={() => dispatch({ type: "RETRY" })}
            type="button"
          >
            다시 시도
          </button>
        ) : null}
        {state.phase === "submitted-incorrect" && state.attemptCount > 1 ? (
          <button
            className={styles.secondaryButton}
            onClick={() => dispatch({ type: "OPEN_EXPLANATION" })}
            type="button"
          >
            해설 보기
          </button>
        ) : null}
        {state.phase === "submitted-incorrect" ? (
          <button
            className={styles.secondaryButton}
            onClick={() => dispatch({ type: "SKIP" })}
            type="button"
          >
            건너뛰기
          </button>
        ) : null}
        <button
          className={styles.primaryButton}
          disabled={!hasSelection}
          onClick={() => dispatch({ type: "CHECK" })}
          type="button"
        >
          확인
        </button>
      </footer>
    </section>
  );
}
