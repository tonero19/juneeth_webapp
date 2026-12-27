import { expect, test } from "@playwright/test";

test.describe("R-01 Landing Page & Global Shell", () => {
  test("renders all 7 landing sections and footer", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByText("Limited Offer: Get €150 OFF Use code: EARLYBIRD150")
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Ready to Start Your SAFe® Journey?" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Why Juneeth Consulting & Academy?" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "From zero to SAFe® certified in 6 steps." })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Not Sure Which SAFe® Course Fits You?" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "SAFe® Certification Courses & Resources",
      })
    ).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  test("supports search modal, cart drawer with EARLYBIRD150, and cookie banner", async ({
    page,
  }) => {
    await page.goto("/");

    // Dismiss cookie banner
    await page.getByRole("button", { name: "Accept" }).click();
    await expect(page.getByRole("region", { name: "Cookie consent" })).toBeHidden();

    // Open search modal and filter
    await page.getByRole("button", { name: "Open course search" }).click();
    const searchDialog = page.getByRole("dialog", { name: "Search courses" });
    await expect(searchDialog).toBeVisible();
    await searchDialog.getByPlaceholder(/Search e\.g\./).fill("Leading SAFe");
    await expect(searchDialog.getByText("Leading SAFe® 6.0 (SAFe® Agilist)")).toBeVisible();

    // Add to cart from search modal -> opens cart drawer
    await searchDialog.getByRole("button", { name: "Add" }).first().click();
    const cartDialog = page.getByRole("dialog", { name: "Shopping Cart" });
    await expect(cartDialog).toBeVisible();
    await expect(cartDialog.getByText("€1200").first()).toBeVisible();

    // Apply promo code EARLYBIRD150
    await cartDialog.getByPlaceholder("EARLYBIRD150").fill("EARLYBIRD150");
    await expect(cartDialog.getByText("-€150")).toBeVisible();
    await expect(cartDialog.getByText("€1050")).toBeVisible();
  });
});
