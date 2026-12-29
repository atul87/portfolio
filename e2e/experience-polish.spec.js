const { test, expect } = require("@playwright/test");

test.describe("Phase 1-4 Visual Architecture & Interaction Polish", () => {
  test("full-bleed hero canvas and z-index layering work at 1920x1080 without overflow", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto("/");

    const metrics = await page.evaluate(() => {
      const ab = document.querySelector("[data-ambient-bg]");
      const nb = document.querySelector("[data-neural-bg]");
      const main = document.querySelector("main");
      return {
        cw: document.documentElement.clientWidth,
        sw: document.documentElement.scrollWidth,
        ambientPos: ab ? getComputedStyle(ab).position : null,
        ambientZ: ab ? getComputedStyle(ab).zIndex : null,
        mainZ: main ? getComputedStyle(main).zIndex : null,
        neuralWidth: nb ? Math.round(nb.getBoundingClientRect().width) : 0,
      };
    });

    expect(metrics.sw).toBeLessThanOrEqual(metrics.cw + 1);
    expect(metrics.ambientPos).toBe("fixed");
    expect(metrics.ambientZ).toBe("0");
    expect(metrics.mainZ).toBe("10");
    expect(metrics.neuralWidth).toBe(1920);
  });

  test("self-hosted Inter, Space Grotesk, and JetBrains Mono fonts load cleanly", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const loaded = await page.evaluate(() =>
      [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family.toLowerCase())
    );

    expect(loaded.some((f) => f.includes("inter"))).toBe(true);
    expect(loaded.some((f) => f.includes("spacegrotesk"))).toBe(true);
    expect(loaded.some((f) => f.includes("jetbrainsmono"))).toBe(true);
  });

  test("desktop cursor spotlight tracks pointer and resets on pointerleave", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const spotlight = page.locator("[data-spotlight]");
    await expect(spotlight).toHaveAttribute("data-spotlight-active", "true");

    await page.mouse.move(360, 280);
    await expect(spotlight).toHaveCSS("opacity", "1");

    const activeState = await spotlight.evaluate((el) => ({
      mx: el.style.getPropertyValue("--mx"),
      my: el.style.getPropertyValue("--my"),
    }));

    expect(activeState.mx).toBe("360px");
    expect(activeState.my).toBe("280px");

    await page.evaluate(() => {
      document.dispatchEvent(new Event("pointerleave"));
    });
    await expect(spotlight).toHaveCSS("opacity", "0");
  });

  test("spotlight and scroll progress bar are disabled under prefers-reduced-motion", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");

    const spotlight = page.locator("[data-spotlight]");
    const progress = page.locator("[data-scroll-progress]");

    await expect(spotlight).toHaveAttribute("data-spotlight-active", "false");
    await expect(spotlight).toHaveCSS("display", "none");
    await expect(progress).toHaveCSS("display", "none");
    await context.close();
  });

  test("spotlight stays inactive on touch devices", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto("/");

    const spotlight = page.locator("[data-spotlight]");
    await expect(spotlight).toHaveAttribute("data-spotlight-active", "false");
    await context.close();
  });

  test("scroll-aware navbar and ambient tone update when scrolling to Research", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const research = page.locator("#research");
    await research.evaluate((el) => el.scrollIntoView({ behavior: "instant", block: "start" }));

    await expect(page.locator("[data-ambient-bg]")).toHaveAttribute("data-ambient-tone", "research");
    await expect(page.locator('a[data-nav-active="true"]', { hasText: "RESEARCH" })).toBeVisible();
  });

  test("flagship architecture previews, Copy DOI, landmarks, and exact education label render", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");

    // Landmarks
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary navigation" })).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();

    // Flagship architecture previews (4 projects)
    const archCount = await page.locator("[data-architecture-preview='true']").count();
    expect(archCount).toBe(4);
    await expect(page.getByText("PaySim Data").first()).toBeVisible();
    await expect(page.getByText("SHAP Explainability").first()).toBeVisible();

    // Copy DOI button
    const copyDoiBtn = page.getByRole("button", { name: /Copy DOI 10\.1109/ }).first();
    await copyDoiBtn.scrollIntoViewIfNeeded();
    await copyDoiBtn.click();
    await expect(copyDoiBtn).toContainText("Copied");

    // Exact education wording (must never say graduated)
    const contactEdu = page.locator("#contact").getByText("Final-Year B.Tech CSE | Expected Graduation: 2027");
    await expect(contactEdu).toBeVisible();
    const footerEdu = page.getByRole("contentinfo").getByText("Final-Year B.Tech CSE | Expected Graduation: 2027");
    await expect(footerEdu).toBeVisible();

    // Keyboard tab reachability check
    await page.goto("/");
    await page.keyboard.press("Tab");
    const focusedTag = await page.evaluate(() => document.activeElement?.tagName);
    expect(focusedTag).toBe("A");
  });
});
