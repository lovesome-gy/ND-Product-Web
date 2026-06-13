import type { LearningItem } from "../../contracts";

export const nfA2Lesson: LearningItem = {
  id: "nf-a2-1",
  title: "분수 덧셈 문장제",
  prompt: "우유 1/2 L 와 2/3 L 를 합치면 모두 몇 L 인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "우유 1/2 L 와 2/3 L 를 합치면 모두 몇 L 인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "두 분수를 더하기 전에 분모를 어떻게 해야 할까요?",
    hint: "두 분수를 더하기 전에 분모를 어떻게 해야 할까요?",
    explanation: [
      "1/2 과 2/3 의 공통분모는 6이에요.",
      "1/2 = 3/6, 2/3 = 4/6 으로 통분하면 3/6 + 4/6 = 7/6 이에요.",
    ],
    correct: [
      "정답이에요! 7/6 L 이 맞아요.",
      "1/2 = 3/6, 2/3 = 4/6 으로 통분하면 3/6 + 4/6 = 7/6 이에요.",
    ],
  },
};

export const nfA2ConceptLesson: LearningItem = {
  id: "nf-a2-2",
  title: "어림하기",
  prompt: "1/2 + 2/3 의 답은 1보다 클까요, 작을까요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "1/2 + 2/3 의 답은 1보다 클까요, 작을까요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "1/2도 2/3도 각각 어느 정도 크기인지 어림해 보세요.",
    hint: "1/2도 2/3도 각각 어느 정도 크기인지 어림해 보세요.",
    explanation: [
      "1/2 은 0.5, 2/3 은 약 0.67이에요.",
      "0.5 + 0.67 = 1.17 이므로 1보다 커요.",
    ],
    correct: [
      "정답이에요! 1보다 커요.",
      "1/2 + 2/3 = 7/6 으로 1보다 큰 대분수예요.",
    ],
  },
};

export const nfA2HintLesson: LearningItem = {
  id: "nf-a2-4",
  title: "분수 뺄셈 힌트 문제",
  prompt: "케이크 5/6 중 1/4 을 먹었어요. 남은 양은 얼마인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "케이크 5/6 중 1/4 을 먹었어요. 남은 양은 얼마인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "5/6 과 1/4 의 공통분모(12)로 먼저 통분해 보세요.",
    hint: "5/6 과 1/4 의 공통분모(12)로 먼저 통분해 보세요.",
    explanation: [
      "5/6 = 10/12, 1/4 = 3/12 로 통분하면 10/12 - 3/12 = 7/12 이에요.",
    ],
    correct: [
      "정답이에요! 7/12 이 맞아요.",
      "5/6 = 10/12, 1/4 = 3/12 로 통분하면 10/12 - 3/12 = 7/12 이에요.",
    ],
  },
};

export const nfA2RetryLesson: LearningItem = {
  id: "nf-a2-5",
  title: "재도전 문제",
  prompt: "물 2/3 컵에 1/2 컵을 더 부으면 모두 몇 컵인가요?",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "물 2/3 컵에 1/2 컵을 더 부으면 모두 몇 컵인가요?",
      },
    ],
  },
  widgets: {},
  feedback: {
    empty: "답을 먼저 입력해 보세요.",
    incorrect: "분모를 같게 만든 뒤 더해 보세요.",
    hint: "01번과 같은 구조예요. 분모를 같게 만든 뒤 더해 보세요.",
    explanation: [
      "2/3 = 4/6, 1/2 = 3/6 으로 통분하면 4/6 + 3/6 = 7/6 이에요.",
    ],
    correct: [
      "정답이에요! 7/6 컵이 맞아요.",
      "2/3 = 4/6, 1/2 = 3/6 으로 통분하면 4/6 + 3/6 = 7/6 이에요.",
    ],
  },
};