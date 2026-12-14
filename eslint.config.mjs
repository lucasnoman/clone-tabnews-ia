import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import vitest from "@vitest/eslint-plugin"

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["test/**/*.{test,spec}.{js,ts,jsx,tsx,mjs,mts,cjs,cts}"],
    ...vitest.configs.recommended,
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig
