import type { LearningItem } from "../../contracts";

export const nfB4Lesson: LearningItem = {
  id: "nf-b4-1",
  title: "분수 곱셈",
  prompt: "1/2 × 1/3 은 얼마인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "1/2 × 1/3 은 얼마인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분수끼리 곱할 때 위는 위끼리, 아래는 아래끼리 어떻게 할까요?",
    hint: "분수끼리 곱할 때 위는 위끼리, 아래는 아래끼리 어떻게 할까요?",
    explanation: [
      "분수끼리 곱할 때는 분자는 분자끼리, 분모는 분모끼리 곱해요.",
      "1/2 × 1/3 = (1×1)/(2×3) = 1/6 이에요.",
    ],
    correct: [
      "정답이에요! 1/6 이 맞아요.",
      "1/2 × 1/3 = 1/6 이에요.",
    ],
  },
};

export const nfB4ConceptLesson: LearningItem = {
  id: "nf-b4-2",
  title: "분수 곱셈 방법",
  prompt: "분수끼리 곱할 때는 무엇을 무엇끼리 곱하나요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "분수끼리 곱할 때는 무엇을 무엇끼리 곱하나요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분수의 위와 아래를 각각 어떻게 처리할까요?",
    hint: "분수의 위와 아래를 각각 어떻게 처리할까요?",
    explanation: [
      "분자는 분자끼리, 분모는 분모끼리 곱해요.",
    ],
    correct: [
      "정답이에요! 분자는 분자끼리, 분모는 분모끼리 곱해요.",
    ],
  },
};

export const nfB4HintLesson: LearningItem = {
  id: "nf-b4-4",
  title: "약분 포함 곱셈",
  prompt: "2/3 × 3/5 는 얼마인가요? (약분하기)",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "2/3 × 3/5 는 얼마인가요? (약분하기)",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분자끼리, 분모끼리 곱한 뒤 같은 수로 약분해 보세요.",
    hint: "분자끼리, 분모끼리 곱한 뒤 같은 수로 약분해 보세요.",
    explanation: [
      "2/3 × 3/5 = (2×3)/(3×5) = 6/15 이에요.",
      "6/15 를 약분하면 2/5 예요.",
    ],
    correct: [
      "정답이에요! 2/5 이 맞아요.",
      "6/15 를 약분하면 2/5 예요.",
    ],
  },
};

export const nfB4RetryLesson: LearningItem = {
  id: "nf-b4-5",
  title: "재도전 문제",
  prompt: "3/4 × 2/5 는 얼마인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "3/4 × 2/5 는 얼마인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분자끼리, 분모끼리 곱해 보세요.",
    hint: "01번과 같은 구조예요. 분자끼리, 분모끼리 곱해 보세요.",
    explanation: [
      "3/4 × 2/5 = (3×2)/(4×5) = 6/20 이에요.",
      "6/20 을 약분하면 3/10 이에요.",
    ],
    correct: [
      "정답이에요! 3/10 이 맞아요.",
      "6/20 을 약분하면 3/10 이에요.",
    ],
  },
};