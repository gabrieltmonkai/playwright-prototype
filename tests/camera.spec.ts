import { test } from "@playwright/test";
import InspectionPage from "../helpers/inspection-page.helper";
import { VehicleParts } from "../helpers/common.types";

test.describe("Camera Functionality", () => {
  test("existing incomplete inspection - capture rear left part", async ({
    page,
  }) => {
    const inspectionPage = new InspectionPage(page);

    // Navigate and authenticate
    await inspectionPage.navigateWithAuth();

    // Handle initial confirmation flow
    await inspectionPage.confirmAndNavigateBack();

    // Skip onboarding tutorial
    await inspectionPage.skipTutorial(4);

    // Verify camera is working
    await inspectionPage.verifyCameraActive();

    // Navigate to specific car part and capture
    await inspectionPage.selectVehiclePart(VehicleParts.RearLeft);
    await inspectionPage.closeTutorialOverlay();

    // Take picture
    await inspectionPage.takePicture();
  });

  test("new inspection - capture front door left", async ({ page }) => {
    const inspectionPage = new InspectionPage(page);

    // Navigate and authenticate
    await inspectionPage.navigateWithAuth(false);

    // Start new inspection flow
    await inspectionPage.pressConfirmButton();

    // Skip onboarding tutorial
    await inspectionPage.skipTutorial(4);

    // Verify camera is working
    await inspectionPage.verifyCameraActive();

    // Navigate to specific car part and capture
    await inspectionPage.selectVehiclePart(VehicleParts.FrontDoorLeft);

    // Take picture
    await inspectionPage.takePicture();
  });
});
