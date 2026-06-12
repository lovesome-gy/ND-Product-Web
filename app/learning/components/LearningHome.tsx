"use client";

import { useEffect, useState } from "react";
import {
  FaBolt,
  FaBookOpen,
  FaCheck,
  FaChevronRight,
  FaRegLightbulb,
  FaRoute,
} from "react-icons/fa";
import styles from "../../page.module.css";
import { combiningPartsLesson } from "../lessons/combiningParts";
import { LessonRuntime } from "./LessonRuntime";

const focusAreas = [
  {
    title: "오늘 할 일",
    label: "오늘의 복습",
    copy: "다음 수학 과제를 이어서 풀고, 놓친 개념을 다시 보거나, 짧은 연산 연습을 시작하세요.",
  },
  {
    title: "학습 경로",
    label: "5.NF 분수",
    copy: "SAT형 큰 단원 분기 대신 레벨 노드와 현재 수업 상태를 기준으로 학습 흐름을 보여줍니다.",
  },
  {
    title: "수업 작업 공간",
    label: "고정형 인터랙티브 캔버스",
    copy: "확인, 초기화, 도움말 프롬프트와 함께 하나의 시각 모델에 집중하게 합니다.",
  },
];

const pathNodes = [
  { title: "분수 시각화", status: "done" },
  { title: "부분 합치기", status: "current" },
  { title: "동치분수", status: "locked" },
  { title: "분수 곱셈", status: "locked" },
];

const sessionKey = "nerdmath:learning-session:v1";

export function LearningHome() {
  const [view, setView] = useState<"dashboard" | "lesson">("dashboard");

  useEffect(() => {
    if (window.sessionStorage.getItem(sessionKey)) {
      setView("lesson");
    }
  }, []);

  return (
    <main className={styles.productShell}>
      <aside className={styles.rail} aria-label="NerdMath 내비게이션">
        <strong className={styles.logo}>NerdMath</strong>
        <nav>
          <button className={styles.active} type="button">
            홈
          </button>
          <button type="button">코스</button>
          <button type="button">수업</button>
          <button type="button">진도</button>
        </nav>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div>
            <p>제품 웹</p>
            <h1>NerdMath 학습자 흐름 기반</h1>
          </div>
          <button onClick={() => setView("lesson")} type="button">
            학습 시작
            <FaChevronRight />
          </button>
        </header>

        {view === "lesson" ? (
          <LessonRuntime lesson={combiningPartsLesson} onExit={() => setView("dashboard")} />
        ) : (
          <>
            <section className={styles.focusGrid} aria-label="선택된 참고 영역">
              {focusAreas.map((area) => (
                <article key={area.title}>
                  <span>{area.label}</span>
                  <h2>{area.title}</h2>
                  <p>{area.copy}</p>
                </article>
              ))}
            </section>

            <section className={styles.productGrid}>
              <article className={styles.pathPanel}>
                <header>
                  <FaRoute />
                  <div>
                    <p>학습 경로</p>
                    <h2>분수 레벨 1</h2>
                  </div>
                </header>
                <div className={styles.nodeList}>
                  {pathNodes.map((node) => (
                    <div
                      className={`${styles.nodeRow} ${styles[node.status]}`}
                      key={node.title}
                    >
                      <span>
                        {node.status === "done" ? (
                          <FaCheck />
                        ) : node.status === "current" ? (
                          <FaBolt />
                        ) : (
                          <FaBookOpen />
                        )}
                      </span>
                      <p>{node.title}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className={styles.lessonPanel}>
                <header>
                  <div>
                    <p>수업 작업 공간</p>
                    <h2>부분 합치기</h2>
                  </div>
                  <button onClick={() => setView("lesson")} type="button">
                    <FaRegLightbulb /> 힌트
                  </button>
                </header>
                <div className={styles.fractionModel} aria-label="분수 모델 미리보기">
                  <span className={styles.shaded} />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <footer>
                  <button type="button">처음부터</button>
                  <button onClick={() => setView("lesson")} type="button">
                    확인
                  </button>
                </footer>
              </article>
            </section>
          </>
        )}
      </section>
    </main>
  );
}
