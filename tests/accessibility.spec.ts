import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";

const require = createRequire(import.meta.url);
const axeScript = require.resolve("axe-core/axe.min.js");

for (const path of ["/", "/gl/", "/ruta-que-no-existe/"]) {
  test(`auditoría automática WCAG 2.2 AA: ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.addScriptTag({ path: axeScript });
    const violations = await page.evaluate(async () => {
      const axe = (window as typeof window & { axe: typeof import("axe-core") }).axe;
      const report = await axe.run({
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
      });

      return report.violations.map(({ id, impact, description, nodes }) => ({
        id,
        impact,
        description,
        elements: nodes.map((node) => node.target),
      }));
    });

    expect(violations).toEqual([]);
  });
}
