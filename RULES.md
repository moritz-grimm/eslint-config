# Rule Configuration

This document provides a detailed overview of all rules included in `@moritz-grimm/eslint-config`.

---

## Module Overview

This config is split into four modules:

- **base**: Core JavaScript and TypeScript linting rules
- **imports**: Import sorting and duplicate detection (via `eslint-plugin-simple-import-sort`)
- **stylistic**: Code formatting and style rules (via `@stylistic/eslint-plugin`)
- **typescript**: TypeScript-specific type-checked rules (via `typescript-eslint`)

Additionally, this config includes:

- `@eslint/js` recommended rules
- TypeScript ESLint's `recommendedTypeChecked` preset
- Global environment support for both browser and Node.js

---

## Ignored Files

The following directories are automatically ignored:

- `node_modules/`
- `dist/`
- `build/`

---

## Base Rules

Core linting rules applicable to both JavaScript and TypeScript files (`**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}`).

### Error Prevention

#### `eqeqeq: ["error", "always"]`

**Always use strict equality (`===` and `!==`) instead of loose equality (`==` and `!=`).**

```js
// ❌ Bad
if (value == 5) { }
if (value != null) { }

// ✅ Good
if (value === 5) { }
if (value !== null) { }
```

**Why?** Loose equality can lead to unexpected type coercion bugs.

---

#### `camelcase: "error"`

**Enforce camelCase naming convention.**

```js
// ❌ Bad
const my_variable = 42;
function get_user_name() { }

// ✅ Good
const myVariable = 42;
function getUserName() { }
```

**Why?** Consistent naming conventions improve readability and are a fundamental JavaScript convention.

> [!NOTE]
> The TypeScript config turns this rule off for TypeScript files and uses
> [`@typescript-eslint/naming-convention`](#typescript-eslintnaming-convention) instead.

---

#### `no-undef: "error"`

**Disallow the use of undeclared variables.**

```js
// ❌ Bad
console.log(unknownVariable); // ReferenceError

// ✅ Good
const knownVariable = 42;
console.log(knownVariable);
```

**Why?** Catches typos and prevents runtime errors from undefined variables.

---

#### `no-unreachable: "error"`

**Disallow unreachable code after return, throw, continue, or break.**

```js
// ❌ Bad
function example() {
    return true;
    console.log("This will never run"); // Unreachable
}

// ✅ Good
function example() {
    console.log("This runs");
    return true;
}
```

**Why?** Unreachable code is dead code and indicates a logic error.

---

#### `prefer-const: "warn"`

**Prefer `const` over `let` for variables that are never reassigned.**

```js
// ⚠️ Warning
let name = "Moritz";
console.log(name);

// ✅ Good
const name = "Moritz";
console.log(name);
```

**Why?** `const` makes code more predictable and prevents accidental reassignment.

> [!NOTE]
> `typescript-eslint/recommendedTypeChecked` raises this rule to `"error"` for TypeScript
> files. The TypeScript config sets it back to `"warn"`, so the level is the same for all files.

---

#### `no-var: "error"`

**Disallow `var` declarations.**

```js
// ❌ Bad
var count = 0;

// ✅ Good
let count = 0;
const limit = 10;
```

**Why?** `var` is function-scoped and can be redeclared, which hides bugs that `let` and `const` catch.

---

#### `prefer-spread: "error"`

**Use spread syntax instead of `.apply()` to pass an array as arguments.**

```js
// ❌ Bad
Math.max.apply(null, numbers);

// ✅ Good
Math.max(...numbers);
```

**Why?** Spread syntax is shorter and does not need the `this` argument of `.apply()`.

---

#### `prefer-rest-params: "error"`

**Use rest parameters instead of `arguments`.**

```js
// ❌ Bad
function sum() {
    let total = 0;
    for (let i = 0; i < arguments.length; i++) total += arguments[i];
    return total;
}

// ✅ Good
function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}
```

**Why?** `arguments` is not a real array, does not show up in the function signature and refers to
the enclosing function inside arrow functions.

---

#### `no-unused-vars: ["warn", { ignoreRestSiblings: true }]`

**Warn on unused variables, except properties left out of an object via rest destructuring.**

Reported as a warning and not an error, since unused variables are common while code is being written.

```js
// ⚠️ Warning
const unusedVariable = 42;

// ✅ Good
const usedVariable = 42;
console.log(usedVariable);

// ✅ Also good (password is left out on purpose)
const { password, ...publicUser } = user;
return publicUser;
```

**Why?** Unused variables are often leftovers from refactoring or point to a forgotten use.

> [!NOTE]
> `typescript-eslint/recommendedTypeChecked` turns this rule off for TypeScript files and uses
> [`@typescript-eslint/no-unused-vars`](#typescript-eslintno-unused-vars-warn--ignorerestsiblings-true-)
> instead, with the same options.

---

## Import Rules

Rules for import and export statements, applicable to both JavaScript and TypeScript files (`**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}`).

### Sorting

#### `simple-import-sort/imports: "warn"`

**Sort import statements.**

Imports are grouped into side effect imports, packages and relative imports, with a blank line between the groups. Within each group they are sorted alphabetically.

```js
// ⚠️ Warning
import { helper } from "./helper.js";
import tseslint from "typescript-eslint";
import js from "@eslint/js";

// ✅ Good
import js from "@eslint/js";
import tseslint from "typescript-eslint";

import { helper } from "./helper.js";
```

**Why?** A fixed order avoids merge conflicts and makes imports easy to scan.

---

#### `simple-import-sort/exports: "warn"`

**Sort `export ... from` statements.**

```js
// ⚠️ Warning
export { b } from "./b.js";
export { a } from "./a.js";

// ✅ Good
export { a } from "./a.js";
export { b } from "./b.js";
```

---

### Duplicates

#### `no-duplicate-imports: ["warn", { allowSeparateTypeImports: true }]`

**Warn on duplicate imports from the same module, except for a separate `import type`.**

```ts
// ⚠️ Warning
import { a } from "module";
import { b } from "module";

// ✅ Good
import { a, b } from "module";

// ✅ Also good (type-only import next to a value import)
import type { A } from "module";
import { b } from "module";
```

**Why?** Duplicate imports clutter the code and can cause confusion.

---

## Stylistic Rules

Code formatting rules powered by `@stylistic/eslint-plugin`. No Prettier needed.

### Semicolons

#### `stylistic/semi: ["warn", "always"]`

**Always use semicolons at the end of statements.**

```js
// ⚠️ Warning
const value = 42
console.log(value)

// ✅ Good
const value = 42;
console.log(value);
```

---

### Indentation

#### `stylistic/indent: ["warn", 4]`

**Use 4 spaces for indentation.**

```js
// ⚠️ Warning (2 spaces)
function example() {
  return true;
}

// ✅ Good (4 spaces)
function example() {
    return true;
}
```

---

### Brace Style

#### `stylistic/brace-style: ["warn", "1tbs", { allowSingleLine: true }]`

**Use the One True Brace Style (1TBS), but allow single-line blocks.**

```js
// ⚠️ Warning
if (condition)
{
    doSomething();
}

// ✅ Good
if (condition) {
    doSomething();
}

// ✅ Also good (single-line allowed)
if (condition) { doSomething(); }
```

---

#### `curly: ["warn", "multi-line"]`

**Require curly braces for multi-line blocks, but allow omitting them for single-line statements.**

```js
// ✅ Good (single-line)
if (condition) doSomething();

// ⚠️ Warning (multi-line without braces)
if (condition)
    doSomething();
    doSomethingElse();

// ✅ Good (multi-line with braces)
if (condition) {
    doSomething();
    doSomethingElse();
}
```

---

### Trailing Commas

#### `stylistic/comma-dangle: ["warn", "always-multiline"]`

**Always use trailing commas in multiline structures.**

```js
// ⚠️ Warning
const obj = {
    a: 1,
    b: 2
};

// ✅ Good
const obj = {
    a: 1,
    b: 2,
};
```

**Why?** Trailing commas make diffs cleaner when adding new lines.

---

### Commas and Delimiters

#### `stylistic/comma-spacing: ["warn", { before: false, after: true }]`

**Require a space after commas, but not before.**

```js
// ⚠️ Warning
const arr = [1 ,2 ,3];
const obj = { a:1,b:2 };

// ✅ Good
const arr = [1, 2, 3];
const obj = { a: 1, b: 2 };
```

---

#### `stylistic/member-delimiter-style: "warn"`

**Enforce semicolons as delimiters in interfaces and type literals.**

```ts
// ⚠️ Warning
interface User {
    name: string,
    age: number,
}

// ✅ Good
interface User {
    name: string;
    age: number;
}
```

---

### Spacing

#### `stylistic/object-curly-spacing: ["warn", "always"]`

**Require spaces inside object literal braces.**

```js
// ⚠️ Warning
const obj = {a: 1, b: 2};

// ✅ Good
const obj = { a: 1, b: 2 };
```

---

#### `stylistic/array-bracket-spacing: ["warn", "always"]`

**Require spaces inside array brackets.**

```js
// ⚠️ Warning
const arr = [1, 2, 3];

// ✅ Good
const arr = [ 1, 2, 3 ];
```

---

#### `stylistic/computed-property-spacing: ["warn", "never"]`

**Disallow spaces inside computed property brackets.**

```js
// ⚠️ Warning
const value = obj[ key ];

// ✅ Good
const value = obj[key];
```

---

#### `stylistic/keyword-spacing: ["warn", { before: true, after: true }]`

**Require spaces before and after keywords.**

```js
// ⚠️ Warning
if(condition){
    return;
}

// ✅ Good
if (condition) {
    return;
}
```

---

#### `stylistic/space-before-function-paren: ["warn", { ... }]`

**Control spacing before function parentheses.**

```js
// ⚠️ Warning
function example () { } // Named function with space
const fn = function () { }; // Anonymous function with space

// ✅ Good
function example() { } // Named: no space
const fn = function() { }; // Anonymous: no space
const arrow = async() => { }; // Async arrow: no space

// ✅ Good (catch blocks need space)
try {
} catch (error) { }
```

---

#### `stylistic/no-trailing-spaces: "warn"`

**Disallow trailing whitespace at the end of lines.**

```js
// ⚠️ Warning
const value = 42;   

// ✅ Good
const value = 42;
```

---

#### `stylistic/eol-last: ["warn", "always"]`

**Require a newline at the end of files.**

**Why?** POSIX standard and prevents issues with some tools.

---

#### `stylistic/no-multi-spaces: "warn"`

**Disallow multiple consecutive spaces.**

```js
// ⚠️ Warning
const value  =  42;

// ✅ Good
const value = 42;
```

---

#### `stylistic/key-spacing: ["warn", { beforeColon: false, afterColon: true }]`

**Require a space after the colon in object keys, but not before.**

```js
// ⚠️ Warning
const obj = { name :"Moritz", age :30 };

// ✅ Good
const obj = { name: "Moritz", age: 30 };
```

---

#### `stylistic/semi-spacing: ["warn", { before: false, after: true }]`

**Require a space after semicolons, but not before.**

```js
// ⚠️ Warning
for (let i = 0 ;i < 10 ;i++) { }

// ✅ Good
for (let i = 0; i < 10; i++) { }
```

---

#### `stylistic/space-infix-ops: "warn"`

**Require spaces around infix operators.**

```js
// ⚠️ Warning
const sum = a+b;
const check = value===true;

// ✅ Good
const sum = a + b;
const check = value === true;
```

---

#### `stylistic/arrow-spacing: "warn"`

**Require spaces before and after the arrow in arrow functions.**

```js
// ⚠️ Warning
const fn = (x)=>x + 1;

// ✅ Good
const fn = (x) => x + 1;
```

---

#### `stylistic/block-spacing: "warn"`

**Require spaces inside single-line blocks.**

```js
// ⚠️ Warning
if (condition) {return true;}

// ✅ Good
if (condition) { return true; }
```

---

#### `stylistic/space-before-blocks: "warn"`

**Require a space before opening braces.**

```js
// ⚠️ Warning
if (condition){
    doSomething();
}
function example(){
    return true;
}

// ✅ Good
if (condition) {
    doSomething();
}
function example() {
    return true;
}
```

---

#### `stylistic/space-in-parens: ["warn", "never"]`

**Disallow spaces inside parentheses.**

```js
// ⚠️ Warning
const result = foo( bar, baz );
if ( condition ) { }

// ✅ Good
const result = foo(bar, baz);
if (condition) { }
```

---

#### `stylistic/template-curly-spacing: ["warn", "never"]`

**Disallow spaces inside template literal placeholders.**

```js
// ⚠️ Warning
const greeting = `Hello, ${ name }!`;

// ✅ Good
const greeting = `Hello, ${name}!`;
```

---

#### `stylistic/switch-colon-spacing: ["warn", { before: false, after: true }]`

**Require a space after the colon in switch cases, but not before.**

```js
// ⚠️ Warning
switch (value) {
    case 1 :doSomething();
        break;
}

// ✅ Good
switch (value) {
    case 1: doSomething();
        break;
}
```

---

### Quotes

#### `stylistic/quotes: ["warn", "double", { "allowTemplateLiterals": "always" }]`

**Use double quotes for strings, but always allow template literals.**

```js
// ⚠️ Warning
const name = 'Moritz';

// ✅ Good
const name = "Moritz";

// ✅ Also good (template literals always allowed)
const greeting = `Hello, ${name}`;
const simple = `Just a string`;
```

---

## TypeScript Rules

TypeScript-specific rules with type-checking enabled. Requires a `tsconfig.json`. Only applies to `**/*.{ts,mts,cts,tsx}` files.

### Type Safety

#### `@typescript-eslint/no-explicit-any: "warn"`

**Warn when using the `any` type.**

Use specific types or `unknown` instead.

```ts
// ⚠️ Warning
function process(data: any) {
    return data;
}

// ✅ Better
function process(data: unknown) {
    return data;
}

// ✅ Best
function process(data: string) {
    return data;
}
```

**Why?** `any` disables type checking and defeats the purpose of TypeScript.

---

#### `@typescript-eslint/explicit-function-return-type: "warn"`

**Warn when function return types are not explicitly defined.**

This is a warning and not an error because type inference is often sufficient.

```ts
// ⚠️ Warning
function calculate(a: number, b: number) {
    return a + b;
}

// ✅ Good
function calculate(a: number, b: number): number {
    return a + b;
}
```

**Why?** Explicit return types make the code more readable and catch type errors early.

---

#### `@typescript-eslint/no-floating-promises: "error"`

**Error on missing `await` for promises.**

```ts
// ❌ Bad
async function fetchData() {
    fetch("/api/data"); // Promise not awaited
}

// ✅ Good
async function fetchData() {
    await fetch("/api/data");
}

// ✅ Also good (if you intentionally don't need the result)
async function fetchData() {
    void fetch("/api/data");
}
```

**Why?** Forgetting to await promises can lead to unhandled errors and race conditions.

---

#### `@typescript-eslint/no-misused-spread: "error"`

**Disallow spreading values where the result is not what it looks like.**

```ts
// ❌ Bad
const data = { ...fetchUser() };   // Promise: results in {}, missing await
const copy = { ...userInstance };  // class instance: methods and getters are lost
const entries = { ...userMap };    // Map: results in {}
const chars = [ ..."text" ];       // string: splits into characters

// ✅ Good
const data = { ...await fetchUser() };
const entries = Object.fromEntries(userMap);
```

**Why?** These spreads run without an error but silently produce an empty or incomplete result.

---

#### `@typescript-eslint/no-unsafe-member-access: "warn"`

**Warn when accessing properties on values typed as `any`.**

```ts
// ⚠️ Warning
function process(data: any) {
    console.log(data.value); // Unsafe member access
}

// ✅ Good
function process(data: { value: string }) {
    console.log(data.value);
}
```

**Why?** Accessing members on `any` bypasses type safety and can lead to runtime errors.

---

#### `@typescript-eslint/no-unused-vars: ["warn", { ignoreRestSiblings: true }]`

**Warn on unused variables, except properties left out of an object via rest destructuring.**

```ts
// ⚠️ Warning
const unusedVariable = 42;
function example(unusedParam: string) {
    return true;
}

// ✅ Good
const usedVariable = 42;
console.log(usedVariable);

function example(param: string) {
    return param.toUpperCase();
}

// ✅ Also good (password is left out on purpose)
const { password, ...publicUser } = user;
return publicUser;
```

**Why?** Unused variables clutter the code and may indicate bugs.

---

#### `@typescript-eslint/consistent-type-imports: "warn"`

**Enforce using `import type` for imports that are only used as types.**

```ts
// ⚠️ Warning
import { User } from "./types"; // User is only used as a type
function greet(user: User): string {
    return `Hello, ${user.name}`;
}

// ✅ Good
import type { User } from "./types";
function greet(user: User): string {
    return `Hello, ${user.name}`;
}
```

**Why?** Type-only imports are erased at compile time and make the intent clearer. They also improve tree-shaking since bundlers can safely remove the import.

---

#### `@typescript-eslint/no-unnecessary-type-assertion: "warn"`

**Warn when a type assertion (`as`) does not change the type of an expression.**

```ts
// ⚠️ Warning
const name = "hello";
const x = name as string; // already a string

function process(value: string | null) {
    if (value !== null) {
        console.log(value as string); // already narrowed to string
    }
}

// ✅ Good (assertion actually changes the type)
const el = document.getElementById("app") as HTMLElement;
```

**Why?** Redundant type assertions add noise and can mask actual type issues during refactoring.

---

### Naming

#### `@typescript-eslint/naming-convention`

**Enforce naming conventions depending on the kind of identifier.**

Replaces `camelcase` for TypeScript files, because it can apply different formats to types and values. Properties and imports are not checked because their names often come from external code such as APIs or libraries.

| Identifier                                  | Format                                                  |
| ------------------------------------------- | ------------------------------------------------------- |
| Default (functions, parameters, methods, …) | `camelCase`, leading underscore allowed                 |
| Variables                                   | `camelCase` or `UPPER_CASE`, leading underscore allowed |
| Classes, interfaces, type aliases, enums    | `PascalCase`                                            |
| Enum members                                | `PascalCase` or `UPPER_CASE`                            |
| Properties, imports                         | Not checked                                             |

```ts
// ⚠️ Warning
let user_name = "Moritz";
interface userData { }
function Get_User(): void { }

// ✅ Good
const MAX_RETRIES = 3;
let userName = "Moritz";
interface UserData { }
enum Color { Red, DARK_BLUE }
function getUser(): void { }

// ✅ Also good (properties are not checked)
const payload = { user_id: 1, "Content-Type": "application/json" };
```

**Why?** Consistent naming shows at a glance whether an identifier is a type, a constant or a regular value.

---

### Included Presets

This config also includes all rules from:

- **`typescript-eslint/recommendedTypeChecked`**: Full suite of TypeScript rules with type-checking
- **`@eslint/js/recommended`**: ESLint's recommended JavaScript rules

For a complete list of these preset rules, see:

- [TypeScript ESLint Recommended Type Checked](https://typescript-eslint.io/linting/configs#recommended-type-checked)
- [ESLint Recommended](https://eslint.org/docs/latest/rules/)

---

## Global Variables

This config automatically provides globals for:

- **Browser**: `window`, `document`, `localStorage`, etc.
- **Node.js**: `process`, `__dirname`, `require`, etc.

You don't need to manually define these globals.

---

## Customization

You can override any rule in your `eslint.config.js`:

```js
import eslintConfig from "@moritz-grimm/eslint-config";

export default [
    ...eslintConfig,
    {
        rules: {
            // Override example: Allow 2 spaces instead of 4
            "stylistic/indent": ["warn", 2],
            
            // Disable a rule
            "prefer-const": "off",
            
            // Make a warning an error
            "@typescript-eslint/no-explicit-any": "error",
        },
    },
];
```

---

## Questions or Issues?

If you find bugs, have suggestions, or want to discuss specific rules, feel free to open an issue on [GitHub](https://github.com/Moritz-Grimm/eslint-config).
