"use client";

import {
  FaBookOpen,
  FaCheck,
  FaChevronRight,
  FaCircleNotch,
  FaCompass,
  FaLayerGroup,
  FaLock,
  FaRoute,
  FaUndoAlt,
} from "react-icons/fa";
import {
  courseNodes,
  masteryBlocks,
  retryItems,
  weekMomentum,
  type CourseNodeStatus,
  type RetryItem,
} from "../model/learningStart";
import styles from "./LearningDashboard.module.css";

type LearningDashboardProps = {
  readonly hasSavedSession: boolean;
  readonly showOnboarding: boolean;
  readonly onCloseOnboarding: () => void;
  readonly onStartLesson: () => void;
};

const iconForCourseStatus = (status: CourseNodeStatus) => {
  switch (status) {
    case "done":
      return <FaCheck />;
    case "current":
      return <FaCircleNotch />;
    case "retry":
      return <FaUndoAlt />;
    case "locked":
      return <FaLock />;
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
};

const retryLabel = (state: RetryItem["state"]): string => {
  switch (state) {
    case "explanation_seen":
      return "해설 확인";
    case "hint_seen":
      return "힌트 확인";
    default: {
      const exhaustive: never = state;
      return exhaustive;
    }
  }
};

export function LearningDashboard({
  hasSavedSession,
  showOnboarding,
  onCloseOnboarding,
  onStartLesson,
}: LearningDashboardProps) {
  return (
    <section className={styles.dashboard} aria-label="학습 시작 대시보드">
      {showOnboarding ? (
        <article className={styles.onboardingCard}>
          <div>
            <p>처음 온 학생에게</p>
            <h2>오늘은 이 한 가지 감각만 잡으면 충분해요.</h2>
            <span>
              문제를 많이 푸는 대신, 조각을 직접 선택하고 다시 생각으로 돌아오는
              방식으로 배워요.
            </span>
          </div>
          <div className={styles.onboardingActions}>
            <button onClick={onCloseOnboarding} type="button">
              건너뛰기
            </button>
            <button onClick={onStartLesson} type="button">
              바로 시작
            </button>
          </div>
        </article>
      ) : null}

      <section className={styles.todayGrid}>
        <article className={styles.loopCard}>
          <div className={styles.cardKicker}>
            <FaLayerGroup />
            오늘의 학습 액션
          </div>
          <h2>1/3을 직접 색칠하고 설명하기</h2>
          <p>남은 단계 3개: 선택하기, 확인하기, 개념 문장으로 정리하기</p>
          <div className={styles.weekRow} aria-label="이번 주 생각 이어가기">
            {weekMomentum.map((day) => (
              <span className={day.complete ? styles.completeDay : ""} key={day.label}>
                {day.complete ? <FaCheck /> : <FaCircleNotch />}
                {day.label}
              </span>
            ))}
          </div>
          <button onClick={onStartLesson} type="button">
            오늘 루프 시작
            <FaChevronRight />
          </button>
        </article>

        <article className={styles.reconnectCard}>
          <div className={styles.cardKicker}>
            <FaUndoAlt />
            다시 연결할 문제
          </div>
          <h2>{hasSavedSession ? "지난번에 멈춘 생각이 있어요." : "다시 이어갈 생각 2개"}</h2>
          <div className={styles.retryList}>
            {retryItems.map((item) => (
              <button key={item.title} onClick={onStartLesson} type="button">
                <span>{retryLabel(item.state)}</span>
                {item.title}
                <FaChevronRight />
              </button>
            ))}
          </div>
        </article>
      </section>

      <section className={styles.detailGrid}>
        <article className={styles.courseCard}>
          <header>
            <FaRoute />
            <div>
              <p>커리큘럼 위치</p>
              <h2>5.NF 분수 감각 지도</h2>
            </div>
          </header>
          <div className={styles.courseList}>
            {courseNodes.map((node) => (
              <button
                className={`${styles.courseNode} ${styles[node.status]}`}
                disabled={node.status === "locked"}
                key={node.title}
                onClick={node.status === "locked" ? undefined : onStartLesson}
                type="button"
              >
                <span>{iconForCourseStatus(node.status)}</span>
                <strong>{node.title}</strong>
                <small>{node.caption}</small>
              </button>
            ))}
          </div>
        </article>

        <article className={styles.modelCard}>
          <header>
            <div>
              <p>수업 작업 공간 미리보기</p>
              <h2>같은 넓이의 세 기둥</h2>
            </div>
            <button onClick={onStartLesson} type="button">
              열기
            </button>
          </header>
          <div className={styles.fractionPreview} aria-label="1/3 분수 모델 미리보기">
            <span className={styles.shaded} />
            <span />
            <span />
            <span />
            <span />
          </div>
          <p>2개와 1개를 하나의 분수로 연결할 수 있게 돼요.</p>
        </article>

        <article className={styles.masteryCard}>
          <header>
            <FaCompass />
            <div>
              <p>개념 블록</p>
              <h2>점수보다 이해의 증거</h2>
            </div>
          </header>
          <div className={styles.masteryList}>
            {masteryBlocks.map((block) => (
              <div className={block.state === "earned" ? styles.earned : ""} key={block.title}>
                <FaBookOpen />
                <strong>{block.title}</strong>
                <p>{block.caption}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </section>
  );
}
