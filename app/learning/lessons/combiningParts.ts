import type { LearningItem } from "../contracts";

export const combiningPartsLesson: LearningItem = {
  id: "combining-parts-1",
  title: "Combining Parts",
  prompt: "Color 1/3 of the shape.",
  renderer: {
    blocks: [
      {
        kind: "paragraph",
        id: "prompt",
        text: "Color 1/3 of the shape.",
      },
      {
        kind: "widget",
        id: "fraction-area-widget-block",
        widgetId: "fraction-area-select 1",
      },
    ],
  },
  widgets: {
    "fraction-area-select 1": {
      id: "fraction-area-select 1",
      type: "fraction-area-select",
      options: {
        viewBox: "0 0 300 300",
        regions: [
          {
            id: "left-column",
            label: "left third",
            shape: { kind: "rect", x: 0, y: 0, width: 100, height: 300 },
          },
          {
            id: "middle-top",
            label: "top half of the middle third",
            shape: { kind: "rect", x: 100, y: 0, width: 100, height: 150 },
          },
          {
            id: "middle-bottom",
            label: "bottom half of the middle third",
            shape: { kind: "rect", x: 100, y: 150, width: 100, height: 150 },
          },
          {
            id: "right-top",
            label: "top triangle of the right third",
            shape: { kind: "polygon", points: ["200,0", "300,150", "200,150"] },
          },
          {
            id: "right-bottom",
            label: "bottom triangle of the right third",
            shape: { kind: "polygon", points: ["200,150", "300,150", "200,300"] },
          },
        ],
        correctSelections: [
          ["left-column"],
          ["middle-top", "middle-bottom"],
          ["right-top", "right-bottom"],
        ],
      },
    },
  },
  feedback: {
    empty: "색칠할 부분을 먼저 선택해 보세요.",
    incorrect: "아직 정확히 1/3이 아니에요. 같은 넓이의 세로 기둥 하나가 전부 색칠됐는지 다시 보세요.",
    hint: "정사각형을 같은 넓이의 세 세로 기둥으로 보면, 한 기둥 전체가 1/3이에요.",
    explanation: [
      "The fraction 1/3 means \"one of three equal parts.\"",
      "Notice how the square is split into three vertical columns of the same size. Since each column covers the same area, shading any one of them gives you exactly 1/3.",
      "Does that make sense?",
    ],
    correct: [
      "맞아요. 정확히 한 세로 기둥만 색칠했어요.",
      "The fraction 1/3 means \"one of three equal parts.\"",
      "Notice how the square is split into three vertical columns of the same size. Since each column covers the same area, shading any one of them gives you exactly 1/3.",
      "Does that make sense?",
    ],
  },
};
