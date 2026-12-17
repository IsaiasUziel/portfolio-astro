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

  test("testimonial dialog keeps focus inside and returns it on Escape", async ({
    page,
  }) => {
    await page.goto("/");

    const trigger = page
      .getByRole("button", { name: /^Leer recomendación de/ })
      .first();
    await trigger.click();

    const dialog = page.locator("dialog[open]");
    await expect(dialog).toHaveCount(1);
    await expect(dialog).toBeVisible();

    for (let press = 0; press < 5; press += 1) {
      await page.keyboard.press("Tab");
      const focusEscapedDialog = await dialog.evaluate((element) => {
        const active = element.ownerDocument.activeElement;
        if (!active || active === element.ownerDocument.body) return false;
        return !element.contains(active);
      });
      expect(focusEscapedDialog).toBe(false);
    }

    await page.keyboard.press("Escape");
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("spanish recommendations are marked as spanish on the english page", async ({
    page,
  }) => {
    await page.goto("/en");

    await expect(
      page.locator("#testimonials blockquote").first(),
    ).toHaveAttribute("lang", "es");
    await expect(
      page.locator("dialog[data-testimonial-modal] blockquote").first(),
    ).toHaveAttribute("lang", "es");

    await page.goto("/");

    await expect(
      page.locator("#testimonials blockquote").first(),
    ).not.toHaveAttribute("lang");
  });
});
