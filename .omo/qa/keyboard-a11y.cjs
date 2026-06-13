const fs = require("node:fs");
const path = require("node:path");
const { execSync } = require("node:child_process");

const globalRoot = execSync("npm root -g", { encoding: "utf8" }).trim();
const { chromium } = require(path.join(globalRoot, "playwright"));

const evidenceDir = ".omo/evidence";

(async () => {
  fs.mkdirSync(evidenceDir, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const log = [];

  try {
    await page.goto("http://localhost:3002/");
    await page.evaluate(() => {
      window.sessionStorage.clear();
    });
    await page.reload();
    await page.getByRole("button", { name: "학습 시작" }).click();
    await page.getByRole("heading", { name: "Combining Parts" }).waitFor({ state: "visible" });

    const audit = await page.locator("[data-region-id]").evaluateAll((nodes) =>
      nodes.map((node) => ({
        id: node.getAttribute("data-region-id"),
        role: node.getAttribute("role"),
        label: node.getAttribute("aria-label"),
        pressed: node.getAttribute("aria-pressed"),
        tabIndex: node.getAttribute("tabindex"),
      })),
    );
    log.push(JSON.stringify(audit, null, 2));

    for (let step = 0; step < 12; step += 1) {
      await page.keyboard.press("Tab");
      const focusedRegionId = await page.evaluate(() =>
        document.activeElement?.getAttribute("data-region-id"),
      );
      log.push(`tab ${step + 1}: ${focusedRegionId ?? "non-region"}`);
      if (focusedRegionId === "left-column") {
        break;
      }
    }

    const focusedRegionId = await page.evaluate(() =>
      document.activeElement?.getAttribute("data-region-id"),
    );
    if (focusedRegionId !== "left-column") {
      throw new Error(`Expected Tab focus on left-column, got ${focusedRegionId ?? "none"}`);
    }

    await page.keyboard.press("Space");
    const pressed = await page.locator('[data-region-id="left-column"]').getAttribute("aria-pressed");
    if (pressed !== "true") {
      throw new Error(`Expected Space to select left-column, got ${pressed}`);
    }

    await page.getByRole("button", { name: "확인" }).click();
    await page.getByText('The fraction 1/3 means "one of three equal parts."').waitFor({
      state: "visible",
    });
    log.push("PASS: keyboard selected left-column and check button confirmed answer");
    fs.writeFileSync(`${evidenceDir}/task-11-keyboard-flow.txt`, log.join("\n"));
    fs.writeFileSync(`${evidenceDir}/task-11-a11y-snapshot.txt`, JSON.stringify(audit, null, 2));
  } finally {
    await browser.close();
  }
})().catch((error) => {
  fs.writeFileSync(`${evidenceDir}/task-11-keyboard-flow.txt`, `FAIL: ${error.stack}`);
  console.error(error);
  process.exit(1);
});
