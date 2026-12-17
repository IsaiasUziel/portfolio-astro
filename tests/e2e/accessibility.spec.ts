import { expect, test, type Locator } from "@playwright/test";

async function expectMinimumTargetSize(target: Locator, minimum = 24) {
  const box = await target.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(minimum);
  expect(box!.height).toBeGreaterThanOrEqual(minimum);
}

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

    await expect(page.locator("#testimonials")).toContainText(
      "shown in their original language",
    );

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
    await expect(page.locator("#testimonials")).not.toContainText(
      "original",
    );
  });

  test("recommendations show a decorative avatar for each person", async ({
    page,
  }) => {
    await page.goto("/");

    const avatars = page.locator("#testimonials .review__avatar img");
    await expect(avatars).toHaveCount(7);
    for (const avatar of await avatars.all()) {
      await expect(avatar).toHaveAttribute("alt", "");
      await expect(avatar).toHaveAttribute("src", /^\/testimonials\/.+\.webp$/);
    }
  });

  test("carousel dots and language switcher meet the 24px target size", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const dots = page.locator(".testimonial-dot");
    await expect(dots.first()).toBeVisible();

    for (const dot of await dots.all()) {
      await expectMinimumTargetSize(dot);
    }

    await expectMinimumTargetSize(
      page.getByRole("link", { name: "Cambiar a inglés" }),
    );
  });

  test("case study stack names are visible text, not focus-only tooltips", async ({
    page,
  }) => {
    await page.goto("/en/projects/portfolio-modernization");

    const stack = page.getByRole("list", { name: "Project technology stack" });

    await expect(stack.getByRole("listitem")).toHaveText([
      "Astro",
      "TypeScript",
      "Tailwind CSS",
    ]);
    await expect(stack.locator("[tabindex]")).toHaveCount(0);
  });

  test("unknown routes render a bilingual 404 page", async ({ page }) => {
    const response = await page.goto("/pagina-que-no-existe");

    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Esta página no existe",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "noindex",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(
      page.getByRole("link", { name: "Go to the English home" }),
    ).toHaveAttribute("href", "/en");
  });
});
