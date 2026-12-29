const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

test.describe("Automated Accessibility (a11y) Audits", () => {
  test("homepage meets full WCAG 2A/2AA accessibility rules", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("blog index meets full WCAG 2A/2AA accessibility rules", async ({ page }) => {
    await page.goto("/blog");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("blog article page meets full WCAG 2A/2AA accessibility rules", async ({ page }) => {
    await page.goto("/blog/naukri-campus-young-turks-2026-journey");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("gallery page meets full WCAG 2A/2AA accessibility rules", async ({ page }) => {
    await page.goto("/gallery");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("chatbot dialog meets full WCAG accessibility rules including color-contrast", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open portfolio chat" }).click();
    await expect(page.getByRole("dialog", { name: "Atul's portfolio assistant" })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .include('section[role="dialog"]')
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
});
