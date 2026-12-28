import { expect, test, type Page } from "@playwright/test";

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      errors.push(msg.text());
    }
  });
  return errors;
}

test.describe("R-04 Corporate & Organisational Agility Rollout", () => {
  test("renders hero, metrics dashboard, rollout phases, and team training with zero errors", async ({
    page,
  }) => {
    const errors = collectErrors(page);

    const response = await page.goto("/corporate");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", {
        name: "Organisational agility rollout, from first pilot to enterprise scale.",
      })
    ).toBeVisible();

    // Simulated live Agile metrics dashboard (R-01 pattern)
    await expect(page.getByText("Business Agility")).toBeVisible();
    await expect(page.getByText("PI Predictability")).toBeVisible();

    // Rollout phases in order
    await expect(
      page.getByRole("heading", { name: "How the rollout works" })
    ).toBeVisible();
    for (const phase of ["Assess", "Pilot", "Scale", "Sustain"]) {
      await expect(
        page.getByRole("heading", { name: phase, exact: true })
      ).toBeVisible();
    }

    // Team training options link into the catalog
    await expect(
      page.getByRole("heading", { name: "Team training by audience" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "SAFe® for Teams" })
    ).toBeVisible();

    // Discovery CTA points at the R-05 form with type pre-selected
    const ctas = page.getByRole("link", {
      name: "Book a discovery consultation",
    });
    await expect(ctas.first()).toBeVisible();
    await expect(ctas.first()).toHaveAttribute(
      "href",
      "/contact?type=discovery-consultation"
    );

    expect(errors).toEqual([]);
  });

  test("team training link navigates into the catalog", async ({ page }) => {
    const errors = collectErrors(page);

    await page.goto("/corporate");
    const catalogCard = page
      .locator("li")
      .filter({ hasText: "Full Training Catalog" });
    await catalogCard.getByRole("link", { name: "View in catalog" }).click();

    await expect(page).toHaveURL(/\/courses$/);
    await expect(
      page.getByRole("heading", {
        name: "SAFe® Certification Trainings & Workshops",
      })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("discovery CTA lands on the contact form with type pre-selected", async ({
    page,
  }) => {
    const errors = collectErrors(page);

    await page.goto("/corporate");
    await page
      .getByRole("link", { name: "Book a discovery consultation" })
      .first()
      .click();

    await expect(page).toHaveURL(/\/contact\?type=discovery-consultation$/);
    await expect(page.getByLabel("Enquiry type")).toHaveValue(
      "discovery-consultation"
    );

    expect(errors).toEqual([]);
  });
});
