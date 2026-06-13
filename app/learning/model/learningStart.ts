export type SidebarItem = {
  readonly label: string;
  readonly tone: "home" | "course" | "lesson" | "progress";
};

export type CourseNodeStatus = "done" | "current" | "retry" | "locked";

export type CourseNode = {
  readonly title: string;
  readonly caption: string;
  readonly status: CourseNodeStatus;
};

export type RetryItem = {
  readonly title: string;
  readonly state: "hint_seen" | "explanation_seen";
};

export type MasteryBlock = {
  readonly title: string;
  readonly caption: string;
  readonly state: "earned" | "next";
};

export const sidebarItems: readonly SidebarItem[] = [
  { label: "홈", tone: "home" },
  { label: "코스 지도", tone: "course" },
  { label: "오늘 루프", tone: "lesson" },
  { label: "성장 기록", tone: "progress" },
];

export const weekMomentum = [
  { label: "월", complete: true },
  { label: "화", complete: true },
  { label: "수", complete: false },
  { label: "목", complete: false },
  { label: "금", complete: false },
] as const;

export const courseNodes: readonly CourseNode[] = [
  {
    title: "전체를 같은 크기로 나누기",
    caption: "완료",
    status: "done",
  },
  {
    title: "같은 분모의 부분 합치기",
    caption: "오늘 이어갈 위치",
    status: "current",
  },
  {
    title: "힌트 후 멈춘 문제",
    caption: "다시 연결 대기",
    status: "retry",
  },
  {
    title: "동치분수로 설명하기",
    caption: "다음에 열릴 개념",
    status: "locked",
  },
];

export const retryItems: readonly RetryItem[] = [
  { title: "해설을 본 1/3 모델", state: "explanation_seen" },
  { title: "힌트 후 멈춘 세로 기둥 선택", state: "hint_seen" },
];

export const masteryBlocks: readonly MasteryBlock[] = [
  {
    title: "전체 나누기",
    caption: "전체를 같은 크기의 조각으로 볼 수 있어요.",
    state: "earned",
  },
  {
    title: "부분 합치기",
    caption: "여러 조각을 하나의 분수로 설명해요.",
    state: "earned",
  },
  {
    title: "동치분수",
    caption: "다음 루프를 마치면 열려요.",
    state: "next",
  },
];
