import next from "eslint-config-next";

/**
 * eslint-config-next ships a flat-config array in v16, so it is spread directly.
 * Wrapping it in FlatCompat is what the older template did, and that throws on
 * this version.
 */
const eslintConfig = [
  ...next,
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
