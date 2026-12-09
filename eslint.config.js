import base from "./configs/eslint.base.config.js";
import imports from "./configs/eslint.imports.config.js";
import stylistic from "./configs/eslint.stylistic.config.js";
import typescript from "./configs/eslint.typescript.config.js";

export default [
    ...base,
    ...imports,
    ...stylistic,
    ...typescript,
];
