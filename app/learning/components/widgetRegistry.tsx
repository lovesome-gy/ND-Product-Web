import type { ComponentType } from "react";
import type { LearningWidget, LearningWidgetId, UserInput } from "../contracts";
import { FractionAreaSelectWidget } from "./FractionAreaSelectWidget";

export type WidgetComponentProps<W extends LearningWidget = LearningWidget> = {
  readonly widget: W;
  readonly value: UserInput | undefined;
  readonly isSubmittedCorrect: boolean;
  readonly onChange: (input: UserInput) => void;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyWidgetComponent = ComponentType<WidgetComponentProps<any>>;

const registry = new Map<string, AnyWidgetComponent>();

function registerWidget(type: LearningWidget["type"], component: AnyWidgetComponent): void {
  registry.set(type, component);
}

export function getWidget(type: string): AnyWidgetComponent | undefined {
  return registry.get(type);
}

// 새 위젯 추가 = 여기에 registerWidget 한 줄
registerWidget("fraction-area-select", ({ widget, value, isSubmittedCorrect, onChange }) => (
  <FractionAreaSelectWidget
    isSubmittedCorrect={isSubmittedCorrect}
    onChange={(input) => onChange(input)}
    options={widget.options}
    value={value?.kind === "fraction-area-select" ? value : undefined}
  />
));
