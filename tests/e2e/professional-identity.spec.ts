import { expect, test } from "@playwright/test";

const jobTitle = "Senior Software Engineer";

test.describe("professional identity", () => {
  for (const path of ["/", "/en"]) {
    test(`sidebar, about and structured data share one job title on ${path}`, async ({
      page,
    }) => {
      await page.goto(path);

      await expect(page.locator("[data-identity-sidebar]")).toContainText(
        jobTitle,
      );
      await expect(page.locator("main .about__text")).toContainText(jobTitle);
      await expect(page).toHaveTitle(`Isaías Cordero · ${jobTitle}`);

      const structuredData = JSON.parse(
        (await page
          .locator('script[type="application/ld+json"]')
          .textContent()) ?? "{}",
      ) as { "@graph": { "@type": string; jobTitle?: string }[] };
      const person = structuredData["@graph"].find(
        (node) => node["@type"] === "Person",
      );

      expect(person?.jobTitle).toBe(jobTitle);
    });
  }

  for (const { locale, role, staleLabel } of [
    { locale: "es", role: "Desarrollador principal", staleLabel: "Tipo" },
    { locale: "en", role: "Lead developer", staleLabel: "Type" },
  ]) {
    test(`case study shows its own role on ${locale}`, async ({ page }) => {
      await page.goto(`/${locale}/projects/teleton-high-traffic-landing`);

      const details = page.locator("main dl");
      await expect(details.locator("dd").first()).toHaveText(role);
      await expect(
        details.locator("dt", { hasText: staleLabel }),
      ).toHaveCount(0);

      await page.goto(`/${locale}/projects`);

      const tile = page.locator("#projects article", {
        has: page.locator('a[href$="/teleton-high-traffic-landing"]'),
      });
      await expect(tile).toContainText(role);
    });
  }
});
