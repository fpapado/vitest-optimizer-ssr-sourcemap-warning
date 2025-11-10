import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    deps: {
      optimizer: {
        ssr: {
          enabled: true,
          // this could be any non-empty array, to trigger the bug
          include: ["is-negative"],
        },
      },
    },
  },
});
