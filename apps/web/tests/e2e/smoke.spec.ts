import { expect, test } from "@playwright/test";

test.describe("Factory Smoke Harness", () => {
  test("renders home shell with zero console or page errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", {
        name: "We help leaders build high-performing agile organisations that scale.",
      })
    ).toBeVisible();
    expect(errors).toEqual([]);
  });
});
