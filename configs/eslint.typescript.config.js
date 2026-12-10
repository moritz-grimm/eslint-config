import tseslint from "typescript-eslint";

import ignores from "./eslint.ignores.config.js";
import { TS_FILES } from "./files.js";

export default [
    ...ignores,
    ...tseslint.configs.recommendedTypeChecked.map(config => ({
        ...config,
        files: TS_FILES,
    })),
    {
        files: TS_FILES,
        languageOptions: {
            parserOptions: {
                project: true,
            },
        },
        rules: {
            // Core Rules
            // typescript-eslint/eslint-recommended raises this to "error"; keep the base config's level
            "prefer-const": "warn",

            // Type Safety
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/no-unsafe-member-access": "warn",
            "@typescript-eslint/no-floating-promises": "error",
            "@typescript-eslint/no-misused-spread": "error",

            // Type Hygiene
            "@typescript-eslint/consistent-type-imports": "warn",
            "@typescript-eslint/no-unnecessary-type-assertion": "warn",
            "@typescript-eslint/no-unused-vars": [ "warn", { ignoreRestSiblings: true }],

            // Explicitness
            "@typescript-eslint/explicit-function-return-type": "warn",
            "@typescript-eslint/explicit-member-accessibility": [ "warn", {
                overrides: {
                    constructors: "no-public",
                },
            }],

            // Naming
            "camelcase": "off",
            "@typescript-eslint/naming-convention": [ "warn",
                { selector: "default", format: [ "camelCase" ], leadingUnderscore: "allow" },
                { selector: "variable", format: [ "camelCase", "UPPER_CASE" ], leadingUnderscore: "allow" },
                { selector: "typeLike", format: [ "PascalCase" ] },
                { selector: "enumMember", format: [ "PascalCase", "UPPER_CASE" ] },
                // Names defined by external code (API fields, imported modules) are not ours to choose
                { selector: "property", format: null },
                { selector: "import", format: null },
            ],
        },
    },
];
