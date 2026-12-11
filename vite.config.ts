import { defineConfig } from "vitest/config"

export default defineConfig({
	test: {
		coverage: {
			reporter: ["text", "json", "html"],
			enabled: true,
			cleanOnRerun: true,
			thresholds: {
				statements: 99,
				branches: 94,
				functions: 95,
				lines: 99,
			},
		},
		globals: true,
		include: ["**/*.spec.[tj]s"],
		testTimeout: 20000,
		isolate: false,
		exclude: ["node_modules", "dist"],
		pool: "threads",
	},
})
