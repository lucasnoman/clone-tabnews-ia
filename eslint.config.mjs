import { defineConfig, globalIgnores } from "eslint/config"
import js from "@eslint/js"
import nextVitals from "eslint-config-next/core-web-vitals"
import vitest from "@vitest/eslint-plugin"

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ["test/**/*.{test,spec}.{js,ts,jsx,tsx,mjs,mts,cjs,cts}"],
    ...vitest.configs.recommended,
    rules: {
      "vitest/no-mocks-import": "error",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig
