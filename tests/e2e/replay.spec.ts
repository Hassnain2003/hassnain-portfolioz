import { test, expect } from "@playwright/test";
test("open and share the failed run from the case study", async ({ page }) => {
  await page.goto("/projects/kube-triage");
  await page.getByText("Explore 30 runs").click();
  await page.getByRole("link", { name: /Run 2/ }).click();
  await page.reload();
  await expect(page.getByText("invalid_schema")).toBeVisible();
  await page.getByText("Out of memory", { exact: true }).click();
  await expect(page.getByText(/Correct diagnosis/)).toBeVisible();
});
test("unpublished and invalid runs return 404", async ({ request }) => {
  for (const suffix of ["sample-001/0", "oomkilled/5", "oomkilled/1a"]) {
    expect(
      (await request.get("/projects/kube-triage/replay/" + suffix)).status(),
    ).toBe(404);
  }
});
