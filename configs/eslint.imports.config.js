import simpleImportSort from "eslint-plugin-simple-import-sort";

import ignores from "./eslint.ignores.config.js";
import { ALL_FILES } from "./files.js";

export default [
    ...ignores,
    {
        plugins: {
            "simple-import-sort": simpleImportSort,
        },
        files: ALL_FILES,
        rules: {
            "simple-import-sort/imports": "warn",
            "simple-import-sort/exports": "warn",
            "no-duplicate-imports": [ "warn", { allowSeparateTypeImports: true }],
        },
    }];
