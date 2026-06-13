const fs = require("node:fs");
const path = require("node:path");
const { execSync } = require("node:child_process");

const globalRoot = execSync("npm root -g", { encoding: "utf8" }).trim();
const { chromium } = require(path.join(globalRoot, "playwright"));

const evidenceDir = ".omo/evidence";
const ulwEvidenceDir = ".omo/ulw-loop/evidence";
const actions = [];

const ensureDirs = () => {
  fs.mkdirSync(evidenceDir, { recursive: true });
  fs.mkdirSync(ulwEvidenceDir, { recursive: true });
};

const expectVisible = async (locator, label) => {
  await locator.waitFor({ state: "visible", timeout: 10000 });
  actions.push(`visible: ${label}`);
};

const expectDisabled = async (locator, label) => {
  const disabled = await locator.isDisabled();
  if (!disabled) {
    throw new Error(`Expected disabled: ${label}`);
  }
  actions.push(`disabled: ${label}`);
};

const expectPressed = async (locator, expected, label) => {
  await locator.waitFor({ state: "attached", timeout: 10000 });
  const deadline = Date.now() + 10000;
  let actual = await locator.getAttribute("aria-pressed");

  while (actual !== expected && Date.now() < deadline) {
    await new Promise((resolve) => {
      setTimeout(resolve, 100);
    });
    actual = await locator.getAttribute("aria-pressed");
  }

  if (actual !== expected) {
    throw new Error(`Expected ${label} aria-pressed=${expected}, got ${actual}`);
  }
  actions.push(`pressed ${label}: ${expected}`);
};

const expectTextAbsent = async (page, text) => {
  const count = await page.getByText(text).count();
  if (count !== 0) {
    throw new Error(`Expected absent text: ${text}`);
  }
  actions.push(`absent: ${text}`);
};

const waitForPersistedRegion = async (page, regionId) => {
  await page.waitForFunction(
    (expectedRegionId) => {
      const raw = window.sessionStorage.getItem("nerdmath:learning-session:v1");
      if (!raw) {
        return false;
      }

      try {
        const state = JSON.parse(raw);
        return state.userInput?.["fraction-area-select 1"]?.regionIds?.includes(expectedRegionId);
      } catch {
        return false;
      }
    },
    regionId,
    { timeout: 10000 },
  );
  actions.push(`persisted: ${regionId}`);
};

(async () => {
  ensureDirs();
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  try {
    await page.goto("http://localhost:3002/");
    await page.evaluate(() => {
      window.sessionStorage.clear();
    });
    await page.reload();
    actions.push("open http://localhost:3002/");

    await page.getByRole("button", { name: "학습 시작" }).click();
    actions.push("click 학습 시작");
    await expectVisible(page.getByRole("heading", { name: "Combining Parts" }), "Combining Parts");
    await expectVisible(page.getByText("Color 1/3 of the shape."), "prompt");
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-8-open-lesson.png` });

    await page.locator('[data-region-id="left-column"]').click();
    actions.push("select left-column");
    await expectPressed(page.locator('[data-region-id="left-column"]'), "true", "left-column");
    await page.getByRole("button", { name: "확인" }).click();
    actions.push("click 확인 for left-column");
    await expectVisible(
      page.getByText('The fraction 1/3 means "one of three equal parts."'),
      "correct concept text",
    );
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-8-correct-flow.png` });
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-10-correct-copy.png` });
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-12-desktop.png` });

    await page.getByRole("button", { name: "처음부터" }).click();
    actions.push("reset after left correct");
    await expectPressed(page.locator('[data-region-id="left-column"]'), "false", "left-column");
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-10-reset.png` });

    await page.locator('[data-region-id="middle-top"]').click();
    await page.locator('[data-region-id="middle-bottom"]').click();
    actions.push("select middle pair");
    await page.getByRole("button", { name: "확인" }).click();
    actions.push("click 확인 for middle pair");
    await expectVisible(page.getByText("맞아요. 정확히 한 세로 기둥만 색칠했어요."), "middle correct");
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-10-middle-correct.png` });

    await page.getByRole("button", { name: "처음부터" }).click();
    await page.locator('[data-region-id="right-top"]').click();
    actions.push("select partial right-top");
    await page.getByRole("button", { name: "확인" }).click();
    actions.push("click 확인 for partial right");
    await expectVisible(page.getByText("아직 정확히 1/3이 아니에요."), "incorrect feedback");
    await expectTextAbsent(page, 'The fraction 1/3 means "one of three equal parts."');
    await page.getByRole("button", { name: "건너뛰기" }).click();
    actions.push("click 건너뛰기 after incorrect");
    await expectVisible(
      page.getByText('The fraction 1/3 means "one of three equal parts."'),
      "skip explanation text",
    );
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-8-incorrect-flow.png` });
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-10-hint-flow.png` });

    await page.getByRole("button", { name: "처음부터" }).click();
    await page.locator('[data-region-id="left-column"]').click();
    actions.push("select left-column before reload");
    await expectPressed(page.locator('[data-region-id="left-column"]'), "true", "left-column before reload");
    await waitForPersistedRegion(page, "left-column");
    await page.reload();
    actions.push("reload for persistence");
    await expectPressed(page.locator('[data-region-id="left-column"]'), "true", "left-column after reload");
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-9-restore-selection.png` });

    await page.getByRole("button", { name: "확인" }).click();
    await expectVisible(
      page.getByText('The fraction 1/3 means "one of three equal parts."'),
      "correct after reload",
    );
    await page.reload();
    await expectVisible(
      page.getByText('The fraction 1/3 means "one of three equal parts."'),
      "correct persisted after reload",
    );
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-9-restore-complete.png` });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.screenshot({ fullPage: true, path: `${evidenceDir}/task-12-mobile.png` });
    actions.push("capture completed mobile viewport 390x844");
    await page.setViewportSize({ width: 1280, height: 900 });

    await page.evaluate(() => {
      window.sessionStorage.setItem("nerdmath:learning-session:v1", "{bad json");
    });
    await page.reload();
    actions.push("reload with corrupt session");
    await expectVisible(page.getByRole("heading", { name: "Combining Parts" }), "corrupt session title");
    await expectDisabled(page.getByRole("button", { name: "확인" }), "check after corrupt session");
    fs.writeFileSync(`${evidenceDir}/task-9-corrupt-session.txt`, "PASS: corrupt session resets");

    fs.writeFileSync(`${ulwEvidenceDir}/G001-C002-browser-flows.txt`, actions.join("\n"));
  } finally {
    await browser.close();
  }
})().catch((error) => {
  fs.writeFileSync(`${ulwEvidenceDir}/G001-C002-browser-flows.txt`, `${actions.join("\n")}\nFAIL: ${error.stack}`);
  console.error(error);
  process.exit(1);
});
