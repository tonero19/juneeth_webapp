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

async function fillValidEnquiry(page: Page) {
  await page.getByLabel("Full name").fill("Ada Example");
  await page.getByLabel("Email address").fill("ada@example.com");
  await page.getByLabel("Organisation (optional)").fill("Example GmbH");
  await page.getByLabel("Enquiry type").selectOption("course");
  await page
    .getByLabel("Message")
    .fill("I would like to know more about the next POPM cohort.");
}

test.describe("R-05 Contact & Enquiry Form", () => {
  test("renders the form and shows inline errors without sending when invalid", async ({
    page,
  }) => {
    const errors = collectErrors(page);
    let submissions = 0;
    await page.route("**/api/contact", async (route) => {
      submissions += 1;
      await route.fulfill({ status: 200, json: { ok: true } });
    });

    const response = await page.goto("/contact");
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: "Contact Juneeth Consulting" })
    ).toBeVisible();
    await expect(page.getByLabel("Full name")).toBeVisible();
    await expect(page.getByLabel("Email address")).toBeVisible();
    await expect(page.getByLabel("Organisation (optional)")).toBeVisible();
    await expect(page.getByLabel("Enquiry type")).toBeVisible();
    await expect(page.getByLabel("Course of interest (optional)")).toBeVisible();
    await expect(page.getByLabel("Message")).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Privacy notice" })
    ).toHaveAttribute("href", "/datenschutzerklarung");

    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter your email address.")).toBeVisible();
    await expect(page.getByText("Please enter a message.")).toBeVisible();
    expect(submissions).toBe(0);

    expect(errors).toEqual([]);
  });

  test("pre-fills the course from ?course= and ignores unknown slugs", async ({
    page,
  }) => {
    const errors = collectErrors(page);

    await page.goto("/contact?course=Jj6du");
    await expect(page.getByLabel("Course of interest (optional)")).toHaveValue(
      "Jj6du"
    );

    await page.goto("/contact?course=not-a-course");
    await expect(page.getByLabel("Course of interest (optional)")).toHaveValue("");
    await expect(
      page.getByRole("heading", { name: "Contact Juneeth Consulting" })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("pre-selects the enquiry type from ?type= and ignores unknown types", async ({
    page,
  }) => {
    const errors = collectErrors(page);

    await page.goto("/contact?type=discovery-consultation");
    await expect(page.getByLabel("Enquiry type")).toHaveValue(
      "discovery-consultation"
    );

    await page.goto("/contact?type=not-a-type");
    await expect(page.getByLabel("Enquiry type")).toHaveValue("course");
    await expect(
      page.getByRole("heading", { name: "Contact Juneeth Consulting" })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("shows the success confirmation on a stubbed delivery", async ({ page }) => {
    const errors = collectErrors(page);
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({ status: 200, json: { ok: true } });
    });

    await page.goto("/contact?course=Jj6du");
    await fillValidEnquiry(page);
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(
      page.getByRole("heading", { name: "Thank you — your enquiry is on its way" })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("preserves input and shows an error on a stubbed delivery failure", async ({
    page,
  }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 502,
        json: { ok: false, error: "Your enquiry could not be sent." },
      });
    });

    await page.goto("/contact");
    await fillValidEnquiry(page);
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(page.getByRole("alert").first()).toContainText(
      "could not be sent"
    );
    await expect(page.getByLabel("Full name")).toHaveValue("Ada Example");
    await expect(page.getByLabel("Message")).toHaveValue(
      "I would like to know more about the next POPM cohort."
    );
    await expect(page.getByRole("button", { name: "Send enquiry" })).toBeEnabled();
  });
});
