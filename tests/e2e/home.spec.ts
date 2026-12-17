import { test, expect } from "@playwright/test";
test("projects and contact work without scripts", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Hassnain Abbas",
  );
  await expect(page.getByText("Case study", { exact: true })).toHaveCount(3);
  await expect(
    page.locator("#contact a[href^='mailto']").first(),
  ).toBeVisible();
  await page.getByText("Case study", { exact: true }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AgentDine");
  await page.close();
});
for (const width of [320, 390, 820, 1440])
  test("responsive homepage " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.getByText("Download résumé")).toBeInViewport();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if (width < 800)
      await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("link", { name: "Work", exact: true }).click();
    await expect(page.getByText("Selected work")).toBeInViewport();
  });
