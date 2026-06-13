import type { LearningItem } from "../../contracts";

export const nfA1Lesson: LearningItem = {
  id: "nf-a1-1",
  title: "같은 분모의 부분 합치기",
  prompt: "1/2 + 1/3 은 얼마인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "1/2 + 1/3 은 얼마인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "아직 정확하지 않아요. 전체를 같은 크기로 나누려면 두 분수의 분모를 같게 해야 해요.",
    hint: "전체를 같은 크기로 나누려면 두 분수의 무엇을 같게 해야 할까요?",
    explanation: [
      "분모가 다른 두 분수를 더하려면 먼저 통분해야 해요.",
      "1/2 = 3/6, 1/3 = 2/6 으로 통분하면 3/6 + 2/6 = 5/6 이에요.",
    ],
    correct: [
      "정답이에요! 5/6 이 맞아요.",
      "1/2 = 3/6, 1/3 = 2/6 으로 통분하면 3/6 + 2/6 = 5/6 이에요.",
    ],
  },
};

export const nfA1ConceptLesson: LearningItem = {
  id: "nf-a1-2",
  title: "분모 맞추기",
  prompt: "분모가 다른 두 분수를 더하려면 먼저 무엇을 같게 만들어야 하나요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "분모가 다른 두 분수를 더하려면 먼저 무엇을 같게 만들어야 하나요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분수의 위(분자)와 아래(분모) 중 어느 쪽을 맞춰야 더할 수 있을까요?",
    hint: "분수의 위(분자)와 아래(분모) 중 어느 쪽을 맞춰야 더할 수 있을까요?",
    explanation: [
      "분모가 다른 두 분수를 더하려면 분모를 같게 만들어야 해요.",
      "이것을 통분이라고 해요.",
    ],
    correct: [
      "정답이에요! 분모를 같게 만들어야 해요.",
      "이것을 통분이라고 해요.",
    ],
  },
};

export const nfA1HintLesson: LearningItem = {
  id: "nf-a1-4",
  title: "힌트 연계 문제",
  prompt: "3/4 + 1/6 은 얼마인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "3/4 + 1/6 은 얼마인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "두 분모 4와 6의 공통분모를 먼저 찾아 통분해 보세요.",
    hint: "두 분모 4와 6의 공통분모를 먼저 찾아 통분해 보세요.",
    explanation: [
      "4와 6의 공통분모는 12예요.",
      "3/4 = 9/12, 1/6 = 2/12 로 통분하면 9/12 + 2/12 = 11/12 이에요.",
    ],
    correct: [
      "정답이에요! 11/12 이 맞아요.",
      "3/4 = 9/12, 1/6 = 2/12 로 통분하면 9/12 + 2/12 = 11/12 이에요.",
    ],
  },
};

export const nfA1RetryLesson: LearningItem = {
  id: "nf-a1-5",
  title: "재도전 문제",
  prompt: "1/3 + 2/5 는 얼마인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "1/3 + 2/5 는 얼마인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분모 3과 5의 공통분모는 무엇일까요?",
    hint: "01번과 같은 구조예요. 분모 3과 5의 공통분모는 무엇일까요?",
    explanation: [
      "3과 5의 공통분모는 15예요.",
      "1/3 = 5/15, 2/5 = 6/15 로 통분하면 5/15 + 6/15 = 11/15 이에요.",
    ],
    correct: [
      "정답이에요! 11/15 이 맞아요.",
      "1/3 = 5/15, 2/5 = 6/15 로 통분하면 5/15 + 6/15 = 11/15 이에요.",
    ],
  },
};