import { expect, test } from "@playwright/test";

test.describe("accessibility and focus", () => {
  test("collapsed mobile contact panel stays out of the tab order", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const toggle = page.locator("[data-contacts-toggle]");
    const panelLinks = page.locator("[data-contacts-panel] a");
    const githubLink = page
      .locator("#identity-social-links")
      .getByRole("link", { name: "GitHub" });

    await expect(toggle).toHaveAccessibleName("Mostrar contacto");
    await expect(githubLink).toBeHidden();

    await toggle.focus();
    await page.keyboard.press("Tab");
    await expect(page.locator("[data-contacts-panel] :focus")).toHaveCount(0);

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(githubLink).toBeVisible();
    await expect(panelLinks.first()).toBeVisible();
  });
});
