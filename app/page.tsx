import {
  FaBolt,
  FaBookOpen,
  FaCheck,
  FaChevronRight,
  FaRegLightbulb,
  FaRoute,
} from "react-icons/fa";
import styles from "./page.module.css";

const focusAreas = [
  {
    title: "Today",
    label: "Daily recovery",
    copy: "Resume the next math task, review a missed idea, or start a short fluency set.",
  },
  {
    title: "Course Path",
    label: "5.NF Fractions",
    copy: "Use level nodes and current lesson state instead of broad SAT-style module branches.",
  },
  {
    title: "Lesson Workspace",
    label: "Interactive fixed canvas",
    copy: "Keep the learner focused on one visual model with check, reset, and helper prompts.",
  },
];

const pathNodes = [
  { title: "Visualize Fractions", status: "done" },
  { title: "Combining Parts", status: "current" },
  { title: "Equivalent Fractions", status: "locked" },
  { title: "Fraction Products", status: "locked" },
];

export default function Home() {
  return (
    <main className={styles.productShell}>
      <aside className={styles.rail} aria-label="NerdMath navigation">
        <strong className={styles.logo}>NerdMath</strong>
        <nav>
          <button className={styles.active} type="button">Home</button>
          <button type="button">Courses</button>
          <button type="button">Lessons</button>
          <button type="button">Progress</button>
        </nav>
      </aside>

      <section className={styles.workspace}>
        <header className={styles.topbar}>
          <div>
            <p>Product Web</p>
            <h1>NerdMath learner flow foundation</h1>
          </div>
          <button type="button">
            Start Learning
            <FaChevronRight />
          </button>
        </header>

        <section className={styles.focusGrid} aria-label="Selected reference parts">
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
                <p>Course Path</p>
                <h2>Fractions Level 1</h2>
              </div>
            </header>
            <div className={styles.nodeList}>
              {pathNodes.map((node) => (
                <div className={`${styles.nodeRow} ${styles[node.status]}`} key={node.title}>
                  <span>{node.status === "done" ? <FaCheck /> : node.status === "current" ? <FaBolt /> : <FaBookOpen />}</span>
                  <p>{node.title}</p>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.lessonPanel}>
            <header>
              <div>
                <p>Lesson Workspace</p>
                <h2>Combining Parts</h2>
              </div>
              <button type="button"><FaRegLightbulb /> Hint</button>
            </header>
            <div className={styles.fractionModel} aria-label="Fraction model preview">
              <span className={styles.shaded} />
              <span />
              <span />
              <span />
              <span />
            </div>
            <footer>
              <button type="button">Start over</button>
              <button type="button">Check</button>
            </footer>
          </article>
        </section>
      </section>
    </main>
  );
}
