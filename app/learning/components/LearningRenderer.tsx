"use client";

import type { LearningItem, LearningWidgetId, UserInput } from "../contracts";
import { FractionAreaSelectWidget } from "./FractionAreaSelectWidget";
import styles from "./LessonExperience.module.css";

type LearningRendererProps = {
  readonly lesson: LearningItem;
  readonly userInput: Readonly<Record<LearningWidgetId, UserInput>>;
  readonly isSubmittedCorrect: boolean;
  readonly onUserInput: (widgetId: LearningWidgetId, input: UserInput) => void;
};

export function LearningRenderer({
  lesson,
  userInput,
  isSubmittedCorrect,
  onUserInput,
}: LearningRendererProps) {
  return (
    <div className={styles.renderer}>
      {lesson.renderer.blocks.map((block) => {
        switch (block.kind) {
          case "paragraph":
            return <p key={block.id}>{block.text}</p>;
          case "widget": {
            const widget = lesson.widgets[block.widgetId];

            if (widget.type !== "fraction-area-select") {
              return (
                <p className={styles.unsupportedWidget} key={block.id}>
                  지원하지 않는 위젯입니다.
                </p>
              );
            }

            return (
              <FractionAreaSelectWidget
                isSubmittedCorrect={isSubmittedCorrect}
                key={block.id}
                onChange={(input) => onUserInput(block.widgetId, input)}
                options={widget.options}
                value={userInput[block.widgetId]}
              />
            );
          }
          default: {
            const exhaustive: never = block;
            return exhaustive;
          }
        }
      })}
    </div>
  );
}
