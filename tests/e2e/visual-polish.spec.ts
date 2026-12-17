import { expect, test, type Locator } from "@playwright/test";

const canvasColor = "rgb(22, 24, 34)";
const brandStrongColor = "rgb(255, 219, 110)";

async function longestLineInCharacters(blocks: Locator) {
  const lengths = await blocks.evaluateAll((elements) =>
    elements.map((element) => {
      const view = element.ownerDocument.defaultView!;
      const walker = element.ownerDocument.createTreeWalker(
        element,
        view.NodeFilter.SHOW_TEXT,
      );
      const range = element.ownerDocument.createRange();
      const charactersPerLine = new Map<number, number>();

      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? "";
        for (let index = 0; index < text.length; index += 1) {
          range.setStart(node, index);
          range.setEnd(node, index + 1);
          const rect = range.getClientRects()[0];
          if (!rect) continue;
          const line = Math.round(rect.top);
          charactersPerLine.set(line, (charactersPerLine.get(line) ?? 0) + 1);
        }
      }

      return Math.max(0, ...charactersPerLine.values());
    }),
  );

  return Math.max(...lengths);
}

test.describe("visual polish", () => {
  test("the active nav tab shows a solid pill with brand text", async ({
    page,
  }) => {
    await page.goto("/en/resume");

    const activeLink = page.locator('nav a[aria-current="page"]');
    await expect(activeLink).toHaveCSS("background-color", canvasColor);
    await expect(activeLink).toHaveCSS("color", brandStrongColor);
    await expect(activeLink).toHaveCSS(
      "-webkit-text-fill-color",
      brandStrongColor,
    );
  });

  test("Escape on a case study keeps the reader on the page", async ({
    page,
  }) => {
    await page.goto("/es/projects/portfolio-modernization");

    const leftCase = page
      .waitForURL(/\/es\/projects\/?$/, { timeout: 1500 })
      .then(
        () => true,
        () => false,
      );
    await page.keyboard.press("Escape");

    expect(await leftCase).toBe(false);
  });

  test("sidebar contact labels are at least 12px", async ({ page }) => {
    await page.goto("/");

    const labels = page.locator(".contact-row p.uppercase");
    await expect(labels).toHaveCount(2);
    for (const label of await labels.all()) {
      await expect(label).toHaveCSS("font-size", "12px");
    }
  });

  test("browser theme color matches the page background", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      "content",
      "#161822",
    );
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      canvasColor,
    );
  });

  test("long-form text keeps a readable line length on wide screens", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.goto("/es/projects/teleton-high-traffic-landing");
    expect(
      await longestLineInCharacters(page.locator(".case-body p, .case-body li")),
    ).toBeLessThanOrEqual(80);

    await page.goto("/es/resume");
    expect(
      await longestLineInCharacters(page.locator("#resume ol ul li")),
    ).toBeLessThanOrEqual(80);
  });
});
