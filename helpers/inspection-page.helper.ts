import { expect, Page, Locator } from "@playwright/test";
import { VehicleParts } from "./common.types";

export default class InspectionPage {
  constructor(private page: Page) {}

  // Navigation helpers
  async navigateWithAuth(useInspectionParam: boolean = true) {
    const inspectionParam = useInspectionParam ? `&i=${process.env.I}` : "";
    await this.page.goto(`/?t=${process.env.T}${inspectionParam}`);
    await this.page.waitForLoadState("networkidle");
  }

  async navigateWithoutInspectionParam() {
    await this.page.goto(`/?t=${process.env.T}`);
    await this.page.waitForLoadState("networkidle");
  }

  // Button locators
  getButtonByTestId(testId: string): Locator {
    return this.page.locator(`[data-testid="${testId}"]`);
  }

  getButtonByText(text: string): Locator {
    return this.page.locator('[data-testid="monk-btn"]', { hasText: text });
  }

  getBackButton(): Locator {
    return this.page
      .locator('[data-testid="monk-btn"]')
      .filter({ has: this.page.locator('path[d^="M16.62"]') });
  }

  getCloseTutorialButton(): Locator {
    return this.page
      .locator('[data-testid="monk-btn"]')
      .filter({ has: this.page.locator('path[fill="#FFFFFF"][d^="M18.3"]') });
  }

  async pressConfirmButton() {
    const confirmButton = this.getButtonByText("Confirm");
    await expect(confirmButton).toBeVisible();
    await confirmButton.click();
  }

  // Workflow actions
  async confirmAndNavigateBack() {
    await this.pressConfirmButton();

    const validateButton = this.getButtonByText("Validate");
    await expect(validateButton).toBeVisible();

    const backButton = this.getBackButton();
    await expect(backButton).toBeVisible();
    await backButton.click();
  }

  async skipTutorial(steps: number = 4) {
    for (let i = 0; i < steps; i++) {
      const nextButton = this.getButtonByText("Next");
      await expect(nextButton).toBeVisible();
      await this.page.waitForTimeout(200);
      await nextButton.click();
    }
  }

  async closeTutorialOverlay() {
    const closeTutorialButton = this.getCloseTutorialButton();
    await expect(closeTutorialButton).toBeVisible();
    await closeTutorialButton.click();
  }

  // Camera helpers
  async verifyCameraActive() {
    await this.page.waitForTimeout(1000);

    const videoElement = this.page.locator("video");
    await expect(videoElement).toBeVisible({ timeout: 5000 });

    const isPlaying = await videoElement.evaluate((video: HTMLVideoElement) => {
      return video.readyState >= 2 && !video.paused;
    });
    expect(isPlaying).toBeTruthy();

    await this.page.waitForTimeout(2000);
  }

  async takePicture() {
    const shutterButton = this.getButtonByTestId("take-picture-btn");
    await expect(shutterButton).toBeVisible();
    await shutterButton.click();
    await this.page.waitForTimeout(1000);
  }

  async takeScreenshot(filename: string) {
    await this.page.screenshot({
      path: `output-screenshots/${filename}-${new Date().toISOString()}.png`,
    });
  }

  // Navigation helpers for car parts
  async scrollToVehiclePartButton(part: VehicleParts) {
    const scrollableDiv = this.page.locator(
      'div[style*="overflow: auto hidden"]'
    );

    await scrollableDiv.evaluate(async (div, part) => {
      const interval = 50;
      const delay = 100;

      while (div.scrollLeft + div.clientWidth < div.scrollWidth) {
        div.scrollLeft += interval;
        await new Promise((resolve) => setTimeout(resolve, delay));

        const button = div.querySelector(
          `[data-testid="monk-btn"][data-text="${part}"]`
        );
        if (
          button &&
          button.getBoundingClientRect().left <
            div.getBoundingClientRect().right
        ) {
          break;
        }
      }
    }, part);
  }

  async selectVehiclePart(part: VehicleParts) {
    await this.scrollToVehiclePartButton(part);

    const partButton = this.getButtonByText(part);
    await expect(partButton).toBeVisible();
    await partButton.click();
    await this.page.waitForTimeout(500);
  }
}
