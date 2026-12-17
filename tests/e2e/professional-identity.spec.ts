import { expect, test } from "@playwright/test";

const jobTitle = "Senior Software Engineer";

test.describe("professional identity", () => {
  for (const path of ["/", "/en"]) {
    test(`sidebar, hero and structured data share one job title on ${path}`, async ({
      page,
    }) => {
      await page.goto(path);

      await expect(page.locator("[data-identity-sidebar]")).toContainText(
        jobTitle,
      );
      await expect(page.locator("main")).toContainText(`${jobTitle} ·`);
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
});
