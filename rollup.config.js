import { readFileSync } from "node:fs";
import resolve from "@rollup/plugin-node-resolve";
import replace from "@rollup/plugin-replace";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

const { version } = JSON.parse(readFileSync("./package.json", "utf8"));

export default {
  input: "src/cupertino-date-time-picker-card.ts",
  output: {
    file: "dist/cupertino-date-time-picker-card.js",
    format: "es",
    inlineDynamicImports: true,
  },
  plugins: [
    replace({ preventAssignment: true, values: { __VERSION__: JSON.stringify(version) } }),
    resolve(),
    typescript(),
    terser({ format: { comments: false } }),
  ],
};
