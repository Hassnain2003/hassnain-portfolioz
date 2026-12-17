import { test, expect } from "@playwright/test";
test("sample flow and navigation dialog", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Run sample order").click();
  await expect(page.getByText(/customer sends/)).toBeVisible();
  await page.getByText("Pause").click();
  await page.getByRole("button", { name: /Step 1/ }).click();
  await expect(page.getByText(/checks the signature/)).toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});
test("résumé is a real PDF", async ({ page, request }) => {
  await page.goto("/resume");
  const path = await page.getByText("Download PDF").getAttribute("href");
  const resp = await request.get(path!);
  expect(resp.headers()["content-type"]).toContain("application/pdf");
  expect((await resp.body()).subarray(0, 4).toString()).toBe("%PDF");
});
test("chat shows the grounded answer", async ({ page }) => {
  await page.route("**/api/chat", (route) =>
    route.fulfill({
      json: {
        answer: "Email Hassnain at abbashussnain818@gmail.com.",
        sources: ["Links"],
      },
    }),
  );
  await page.goto("/");
  await page.getByLabel("Open chat assistant").click();
  await page.getByText("How can I contact him?").click();
  await expect(page.getByText("Email Hassnain at abbashussnain818@gmail.com.")).toBeVisible();
});
test("search and sharing metadata use the deployment URL", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    /^https:\/\/hassnain-portfolioz\.vercel\.app\/?$/,
  );
  await expect(page.locator("main")).toHaveCount(1);
});
