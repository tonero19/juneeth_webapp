import { expect, test } from "@playwright/test";

test.describe("R-03 Course & Resource Detail Pages", () => {
  test("renders /b/Jj6du, expands dates, copies promo, and adds to cart with zero errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    const response = await page.goto("/b/Jj6du");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", {
        name: "SAFe® 6.0 Product Owner / Product Manager (POPM)",
      })
    ).toBeVisible();
    await expect(
      page.getByLabel("Interactive Agile Transformation particle visualization")
    ).toBeVisible();

    // Expand session dates
    await page.getByRole("button", { name: "+ View 4 More Dates" }).click();
    await expect(page.getByText("Mar 26–27, 2027")).toBeVisible();

    // Copy promo code
    await page
      .getByRole("button", { name: "Copy EARLYBIRD150 (-€150)" })
      .click();
    await expect(
      page.getByRole("button", { name: "Copied EARLYBIRD150!" })
    ).toBeVisible();

    // Add course to cart
    await page.getByRole("button", { name: "Add Course to Cart" }).click();
    const cartDialog = page.getByRole("dialog", { name: "Shopping Cart" });
    await expect(cartDialog).toBeVisible();
    await expect(cartDialog.getByText("€1250").first()).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("renders free workshop /b/paRLS", async ({ page }) => {
    const response = await page.goto("/b/paRLS");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", {
        name: "SAFe® Career & PI Planning Live Workshop",
      })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Reserve Free Access" })
    ).toBeVisible();
  });
});
