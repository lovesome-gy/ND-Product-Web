"use client";

import { useEffect, useState } from "react";
import {
  FaChevronRight,
  FaHome,
  FaMapSigns,
  FaRegLightbulb,
  FaSeedling,
} from "react-icons/fa";
import { sidebarItems, type SidebarItem } from "../model/learningStart";
import { combiningPartsLesson } from "../lessons/combiningParts";
import { LearningDashboard } from "./LearningDashboard";
import { LessonRuntime } from "./LessonRuntime";
import styles from "./LearningHome.module.css";

const sessionKey = "nerdmath:learning-session:v1";
const onboardingKey = "nerdmath:onboarding:v1";

const iconForSidebar = (item: SidebarItem) => {
  switch (item.tone) {
    case "home":
      return <FaHome />;
    case "course":
      return <FaMapSigns />;
    case "lesson":
      return <FaRegLightbulb />;
    case "progress":
      return <FaSeedling />;
    default: {
      const exhaustive: never = item.tone;
      return exhaustive;
    }
  }
};

export function LearningHome() {
  const [view, setView] = useState<"dashboard" | "lesson">("dashboard");
  const [hasSavedSession, setHasSavedSession] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    setHasSavedSession(window.sessionStorage.getItem(sessionKey) !== null);
    setShowOnboarding(window.localStorage.getItem(onboardingKey) !== "complete");
  }, []);

  const closeOnboarding = () => {
    window.localStorage.setItem(onboardingKey, "complete");
    setShowOnboarding(false);
  };

  const openDashboard = () => {
    setHasSavedSession(window.sessionStorage.getItem(sessionKey) !== null);
    setView("dashboard");
  };

  const startLesson = () => {
    closeOnboarding();
    setView("lesson");
  };

  return (
    <main className={styles.productShell}>
      <aside className={styles.rail} aria-label="NerdMath 내비게이션">
        <strong className={styles.logo}>
          <span aria-hidden="true" />
          NerdMath
        </strong>
        <nav>
          {sidebarItems.map((item) => (
            <button
              className={item.label === "홈" ? styles.active : ""}
              key={item.label}
              onClick={item.label === "홈" ? openDashboard : undefined}
              type="button"
            >
              {iconForSidebar(item)}
              {item.label}
            </button>
          ))}
        </nav>
        <div className={styles.accountCard}>
          <span>k</span>
          <div>
            <strong>kwonup9457</strong>
            <p>분수 레벨 1 진행 중</p>
          </div>
        </div>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div>
            <p>오늘 닫을 수 있는 학습 루프</p>
            <h1>같은 분모의 부분을 하나의 분수로 연결하기</h1>
          </div>
          <button onClick={startLesson} type="button">
            {hasSavedSession ? "이어서 학습" : "오늘 루프 시작"}
            <FaChevronRight />
          </button>
        </header>

        {view === "lesson" ? (
          <LessonRuntime lesson={combiningPartsLesson} onExit={openDashboard} />
        ) : (
          <LearningDashboard
            hasSavedSession={hasSavedSession}
            onCloseOnboarding={closeOnboarding}
            onStartLesson={startLesson}
            showOnboarding={showOnboarding}
          />
        )}
      </section>
    </main>
  );
}
