import js from "@eslint/js";
import globals from "globals";

import ignores from "./eslint.ignores.config.js";
import { ALL_FILES } from "./files.js";

export default [
    ...ignores,
    {
        files: ALL_FILES,
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        rules: {
            ...js.configs.recommended.rules,
            "eqeqeq": [ "error", "always" ],
            "no-undef": "error",
            "no-unreachable": "error",
            "no-unused-vars": [ "warn", { ignoreRestSiblings: true }],
            "prefer-const": "warn",
            "no-var": "error",
            "prefer-spread": "error",
            "prefer-rest-params": "error",
            "camelcase": "error",
        },
    }];
