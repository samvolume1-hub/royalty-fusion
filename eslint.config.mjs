import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["app/components/platform-carousel.tsx"],
    // Keep the existing no-IntersectionObserver fallback; the carousel is intentionally locked.
    rules: { "react-hooks/set-state-in-effect": "off" }
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"])
]);

export default eslintConfig;
