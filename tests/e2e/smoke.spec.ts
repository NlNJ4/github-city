import { test, expect } from "@playwright/test";

test.describe("Smoke", () => {
  test("homepage loads and shows title", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("GitHub City")).toBeVisible();
  });
});
