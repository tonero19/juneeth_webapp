import { expect, test } from "@playwright/test";

test.describe("R-02 Trainings Catalog & Placement Test", () => {
  test("renders catalog, filters courses, and runs placement test with zero errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    const response = await page.goto("/courses");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: "SAFe® Certification Trainings & Workshops" })
    ).toBeVisible();

    // Filter by Workshop category
    await page.getByRole("button", { name: "Workshop", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "SAFe® Career & PI Planning Live Workshop" })
    ).toBeVisible();

    // Reset to All and search for DevOps
    await page.getByRole("button", { name: "All", exact: true }).click();
    await page.getByLabel("Filter trainings").fill("DevOps");
    await expect(
      page.getByRole("heading", { name: "SAFe® 6.0 DevOps (SDP)" })
    ).toBeVisible();

    // Run 2-minute placement test
    await page.getByLabel("1. Your Current Role").selectOption("scrum_master");
    await page.getByLabel("3. Primary Goal").selectOption("lead_art");
    const result = page.getByTestId("placement-result");
    await expect(
      result.getByRole("heading", { name: "SAFe® 6.0 Release Train Engineer (RTE)" })
    ).toBeVisible();

    // Add recommended course to cart
    await result.getByRole("button", { name: "Add Recommended Course" }).click();
    const cartDialog = page.getByRole("dialog", { name: "Shopping Cart" });
    await expect(cartDialog).toBeVisible();
    await expect(cartDialog.getByText("€1500").first()).toBeVisible();

    expect(errors).toEqual([]);
  });
});
