import { expect, test } from "@playwright/test";

test("Poppins is served by the site instead of relying on installed fonts", async ({
  page,
}) => {
  const fontRequests: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "font") fontRequests.push(request.url());
  });

  await page.goto("/");

  const loadedFamilies = await page.locator("body").evaluate(async (body) => {
    const fonts = body.ownerDocument.fonts;
    await fonts.ready;
    const families: string[] = [];
    fonts.forEach((face) => {
      if (face.status === "loaded") families.push(face.family);
    });
    return families;
  });

  expect(loadedFamilies.some((family) => family.startsWith("Poppins"))).toBe(
    true,
  );
  expect(fontRequests.length).toBeGreaterThan(0);
  for (const url of fontRequests) {
    expect(new URL(url).origin).toBe(new URL(page.url()).origin);
  }
  await expect(page.locator("body")).toHaveCSS("font-family", /^Poppins/);
});
