import assert from "node:assert/strict";
import test from "node:test";
import { combiningPartsLesson } from "../../app/learning/lessons/combiningParts";
import {
  createInitialLearningState,
  learningReducer,
  restoreLearningState,
} from "../../app/learning/runtime/reducer";
import { scoreFractionAreaSelect } from "../../app/learning/scoring/fractionAreaSelect";
import type { FractionAreaSelectInput } from "../../app/learning/contracts";

const widget = combiningPartsLesson.widgets["fraction-area-select 1"];

if (widget.type !== "fraction-area-select") {
  throw new Error("Expected the Combining Parts lesson to use fraction-area-select");
}

const input = (regionIds: readonly string[]): FractionAreaSelectInput => ({
  kind: "fraction-area-select",
  regionIds,
});

test("combiningPartsLesson stores all one-third correct selections as data", () => {
  assert.deepEqual(widget.options.correctSelections, [
    ["left-column"],
    ["middle-top", "middle-bottom"],
    ["right-top", "right-bottom"],
  ]);
  assert.equal(combiningPartsLesson.renderer.blocks[0]?.kind, "paragraph");
  assert.equal(combiningPartsLesson.renderer.blocks[1]?.kind, "widget");
});

test("scoreFractionAreaSelect accepts each equal vertical third", () => {
  assert.equal(scoreFractionAreaSelect(widget.options, input(["left-column"])).status, "correct");
  assert.equal(
    scoreFractionAreaSelect(widget.options, input(["middle-bottom", "middle-top"])).status,
    "correct",
  );
  assert.equal(
    scoreFractionAreaSelect(widget.options, input(["right-bottom", "right-top"])).status,
    "correct",
  );
});

test("scoreFractionAreaSelect rejects empty, unknown, partial, and mixed selections", () => {
  assert.equal(scoreFractionAreaSelect(widget.options, input([])).status, "empty");
  assert.equal(scoreFractionAreaSelect(widget.options, input(["ghost-region"])).status, "invalid");
  assert.equal(scoreFractionAreaSelect(widget.options, input(["middle-top"])).status, "incorrect");
  assert.equal(scoreFractionAreaSelect(widget.options, input(["right-top"])).status, "incorrect");
  assert.equal(
    scoreFractionAreaSelect(widget.options, input(["left-column", "middle-top"])).status,
    "incorrect",
  );
});

test("learningReducer records input and correct/incorrect attempt events", () => {
  const initial = createInitialLearningState(combiningPartsLesson);
  const changed = learningReducer(combiningPartsLesson, initial, {
    type: "INPUT_CHANGED",
    widgetId: "fraction-area-select 1",
    input: input(["left-column"]),
  });
  const checked = learningReducer(combiningPartsLesson, changed, { type: "CHECK" });

  assert.equal(changed.phase, "answering");
  assert.equal(checked.phase, "submitted-correct");
  assert.deepEqual(checked.userInput["fraction-area-select 1"], input(["left-column"]));
  assert.deepEqual(
    checked.events.map((event) => event.type),
    ["problem_started", "input_changed", "answer_submitted", "answer_correct"],
  );

  const wrong = learningReducer(combiningPartsLesson, initial, {
    type: "INPUT_CHANGED",
    widgetId: "fraction-area-select 1",
    input: input(["middle-top"]),
  });
  const wrongChecked = learningReducer(combiningPartsLesson, wrong, { type: "CHECK" });
  assert.equal(wrongChecked.phase, "submitted-incorrect");
  assert.equal(wrongChecked.lastResult?.status, "incorrect");
});

test("learningReducer supports hint, retry, skip, explanation, concept confirmation, and reset", () => {
  const initial = createInitialLearningState(combiningPartsLesson);
  const withHint = learningReducer(combiningPartsLesson, initial, { type: "OPEN_HINT" });
  const retrying = learningReducer(combiningPartsLesson, withHint, { type: "RETRY" });
  const skipped = learningReducer(combiningPartsLesson, retrying, { type: "SKIP" });
  const explaining = learningReducer(combiningPartsLesson, skipped, { type: "OPEN_EXPLANATION" });
  const confirmed = learningReducer(combiningPartsLesson, explaining, { type: "CONFIRM_CONCEPT" });
  const reset = learningReducer(combiningPartsLesson, confirmed, { type: "START_OVER" });

  assert.equal(withHint.phase, "hint-open");
  assert.equal(retrying.phase, "answering");
  assert.equal(skipped.phase, "skipped");
  assert.equal(explaining.phase, "explanation-open");
  assert.equal(confirmed.phase, "completed");
  assert.equal(reset.phase, "answering");
  assert.deepEqual(reset.userInput, {});
  assert.ok(reset.events.some((event) => event.type === "start_over"));
});

test("restoreLearningState resets invalid persisted data and restores valid state", () => {
  const initial = createInitialLearningState(combiningPartsLesson);
  const changed = learningReducer(combiningPartsLesson, initial, {
    type: "INPUT_CHANGED",
    widgetId: "fraction-area-select 1",
    input: input(["left-column"]),
  });
  const restored = restoreLearningState(combiningPartsLesson, JSON.stringify(changed));
  const invalid = restoreLearningState(combiningPartsLesson, "{not-json");

  assert.deepEqual(restored.userInput["fraction-area-select 1"], input(["left-column"]));
  assert.equal(invalid.phase, "answering");
  assert.deepEqual(invalid.userInput, {});
});
