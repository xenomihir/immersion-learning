import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Node CommonJS build tooling and downloaded reference material — not
    // app code, so the TypeScript and Next rules do not apply to them.
    "scripts/**",
    "reference/**",
    "content/**",
    "fetch_images.js",
  ]),
]);

export default eslintConfig;
