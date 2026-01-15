import { test, expect } from "@playwright/test";

test.describe("Camera Functionality", () => {
  test("should navigate to homepage and click confirm button", async ({
    page,
  }) => {
    // Navigate to the homepage
    await page.goto("/?i=" + process.env.I + "&t=" + process.env.T);

    // Wait for the page to load
    await page.waitForLoadState("networkidle");

    // Locate the capture button and click it
    const confirmButton = page.locator('[data-testid="monk-btn"]');
    await expect(confirmButton).toBeVisible();
    await confirmButton.click();

    // Identify X button by testId and svg nesting and click it to close any backdrop
    // const backdropCloseButton = page.locator('[data-testid="monk-btn"]', {
    //   has: page.locator("svg"),
    // });
    // if (await backdropCloseButton.isVisible())
    //   await backdropCloseButton.click();

    // await page.waitForTimeout(3000);

    // Locate the validate button by testid and text "Validate" and click it
    const validateButton = page.locator('[data-testid="monk-btn"]', {
      hasText: "Validate",
    });
    await expect(validateButton).toBeVisible();

    // Locate back icon button: testId is monk-btn and its sibling is a div containing text Photos
    // Create the locator for this button: <div><button data-testid="monk-btn">...</button><div>Photos></div></div>
    const backButton = page.locator('[data-testid="monk-btn"]').filter({
      has: page.locator('path[d^="M16.62"]'),
    });
    await expect(backButton).toBeVisible();
    await backButton.click();

    // Press next button four times to skip through tutorial
    for (let i = 0; i < 4; i++) {
      const nextButton = page.locator('[data-testid="monk-btn"]', {
        hasText: "Next",
      });
      await expect(nextButton).toBeVisible();
      await page.waitForTimeout(200);
      await nextButton.click();
    }
  });
});
