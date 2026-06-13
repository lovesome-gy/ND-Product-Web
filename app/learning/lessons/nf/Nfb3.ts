import type { LearningItem } from "../../contracts";

export const nfB3Lesson: LearningItem = {
  id: "nf-b3-1",
  title: "나눗셈과 분수",
  prompt: "초콜릿 3개를 4명이 똑같이 나누면 한 명은 몇 개를 받나요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "초콜릿 3개를 4명이 똑같이 나누면 한 명은 몇 개를 받나요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "전체로 나누는 양은 무엇이고 몇 명에게 나누나요?",
    hint: "전체로 나누는 양은 무엇이고 몇 명에게 나누나요?",
    explanation: [
      "3개를 4명이 나누면 3 ÷ 4 = 3/4 이에요.",
      "나눗셈 a ÷ b 는 분수 a/b 로 나타낼 수 있어요.",
    ],
    correct: [
      "정답이에요! 3/4 개가 맞아요.",
      "나눗셈 3 ÷ 4 = 3/4 이에요.",
    ],
  },
};

export const nfB3ConceptLesson: LearningItem = {
  id: "nf-b3-2",
  title: "나눗셈을 분수로",
  prompt: "3 ÷ 4 를 분수로 나타내면?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "3 ÷ 4 를 분수로 나타내면?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "a ÷ b 에서 나누어지는 수는 어디로 갈까요?",
    hint: "a ÷ b 에서 나누어지는 수는 어디로 갈까요?",
    explanation: [
      "a ÷ b = a/b 예요.",
      "나누어지는 수(3)가 분자, 나누는 수(4)가 분모가 돼요.",
    ],
    correct: [
      "정답이에요! 3/4 이 맞아요.",
      "a ÷ b = a/b 예요.",
    ],
  },
};

export const nfB3HintLesson: LearningItem = {
  id: "nf-b3-4",
  title: "힌트 연계 문제",
  prompt: "리본 7m를 8명이 똑같이 나누면 한 명은 몇 m 인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "리본 7m를 8명이 똑같이 나누면 한 명은 몇 m 인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "전체 길이를 사람 수로 나눠 보세요. 답이 1보다 클까요 작을까요?",
    hint: "전체 길이를 사람 수로 나눠 보세요. 답이 1보다 클까요 작을까요?",
    explanation: [
      "7 ÷ 8 = 7/8 이에요.",
      "7/8 은 1보다 작아요.",
    ],
    correct: [
      "정답이에요! 7/8 m 이 맞아요.",
      "7 ÷ 8 = 7/8 이에요.",
    ],
  },
};

export const nfB3RetryLesson: LearningItem = {
  id: "nf-b3-5",
  title: "재도전 문제",
  prompt: "피자 5판을 6명이 똑같이 나누면 한 명은 몇 판인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "피자 5판을 6명이 똑같이 나누면 한 명은 몇 판인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "전체와 사람 수만 바뀌었어요. 01번과 같은 구조로 풀어보세요.",
    hint: "01번과 같은 구조예요. 전체와 사람 수만 바뀌었습니다.",
    explanation: [
      "5 ÷ 6 = 5/6 이에요.",
    ],
    correct: [
      "정답이에요! 5/6 판이 맞아요.",
      "5 ÷ 6 = 5/6 이에요.",
    ],
  },
};