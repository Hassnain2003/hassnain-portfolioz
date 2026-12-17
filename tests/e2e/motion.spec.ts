import { expect, test } from "@playwright/test";

test("motion adds polish without moving the layout", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const headline = page.getByRole("heading", { level: 1 });
  await expect(headline).toBeVisible();
  await expect(page.locator(".intro .buttons")).toHaveCSS(
    "animation-name",
    "enter",
  );
  const card = page.locator(".project").first();
  const before = await card.evaluate((el) => (el as HTMLElement).offsetTop);
  await card.hover();
  await expect(card).not.toHaveCSS("transform", "none");
  expect(await card.evaluate((el) => (el as HTMLElement).offsetTop)).toEqual(
    before,
  );
  await page.locator(".gateway").scrollIntoViewIfNeeded();
  await expect(page.locator(".gateway .barline > div > div").first()).toHaveCSS(
    "animation-name",
    "draw",
  );
});
test("reduced motion keeps the work and walkthrough static", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".intro .buttons")).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.getByRole("button", { name: "Run sample order" }).click();
  await expect(page.locator(".illuminated")).toHaveCSS(
    "animation-name",
    "none",
  );
  const card = page.locator(".project").first();
  await card.hover();
  await expect(card).toHaveCSS("transform", "none");
  await expect(page.locator(".restaurant img")).toHaveCSS("translate", "none");
});
