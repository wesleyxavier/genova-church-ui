import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { settings: { next: { rootDir: "tests/consumer" } } },
  globalIgnores(["**/.next/**", "**/next-env.d.ts", "worktrees/**", "graphify-out/**", "playwright-report/**", "test-results/**"]),
]);
