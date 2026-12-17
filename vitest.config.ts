import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "astro:content": "/tests/unit/mocks/astro-content.ts",
    },
  },
  test: {
    include: ["tests/unit/**/*.spec.ts"],
    environment: "node",
    coverage: {
      enabled: false,
    },
  },
});
