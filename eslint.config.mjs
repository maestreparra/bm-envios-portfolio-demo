import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

/**
 * eslint-config-next 16.3.5 ships native flat-config arrays. Importing
 * them directly (rather than via `FlatCompat().extends(...)`, the
 * legacy-shareable-config bridge) avoids a real, reproducible crash in
 * this dependency combination: `@eslint/eslintrc`'s legacy config
 * validator throws `TypeError: Converting circular structure to JSON`
 * while formatting a schema error for eslint-plugin-react's flat config
 * object, which self-references its own `plugins.react` entry. This is a
 * genuine tooling incompatibility, not a project config mistake -- see
 * the documented compatibility decision.
 */
const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "playwright-report/**",
      "test-results/**",
      "evidence/**",
    ],
  },
];

export default eslintConfig;
