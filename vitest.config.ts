import { defineConfig } from "vitest/config"

// Flexily's own root config, so its suite never walks up into a host monorepo's config. `unit` is what `bun run test`
// runs; the differential fuzz (100 seeds against Yoga) stays a separate run, `bun run test:fuzz`.
export default defineConfig({
  test: {
    // Shared fleet host cap: an uncapped standalone run spawns 31 workers (#44009); CLI --maxWorkers still wins.
    maxWorkers: 2,
    projects: [
      { test: { name: "unit", include: ["tests/**/*.test.ts"] } },
      { test: { name: "fuzz", include: ["tests/**/*.fuzz.ts"] } },
    ],
  },
})
