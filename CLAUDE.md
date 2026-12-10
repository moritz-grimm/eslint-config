# CLAUDE.md

Shareable ESLint flat config, published as `@moritz-grimm/eslint-config`.

## Structure

- `eslint.config.js` combines the modules in this order: base => imports => stylistic => typescript.
- `configs/` holds one file per module, exported separately via `exports` in `package.json`.
- `configs/files.js` defines the file globs shared by all modules.

## Documentation must follow every rule change

A change to a rule in `configs/` (added, removed, level or options changed) is not done until these
files match it:

- **`RULES.md`:** one section per rule, see the format below
- **`CHANGELOG.md`:** an entry under `## [Unreleased]`, in `Added`, `Changed`, `Fixed` or `Removed`
- **`README.md`:** the quick overview under "What's Included?", if the change affects it
- **`README.md` and `package.json` `exports`:** when a config module is added or removed

### RULES.md section format

````markdown
#### `rule-name: ["warn", { option: value }]`

**What the rule does, including what its options allow or exclude.**

```js
// ⚠️ Warning   (❌ Bad for rules set to "error")
...

// ✅ Good
...
```

**Why?** Why the rule is enabled: the problem it prevents.

> [!NOTE]
> Optional: interactions with other configs, e.g. a preset that overrides the rule for TypeScript files.
````

- The heading shows the level and options exactly as configured.
- `**Why?**` contains only the reason the rule is enabled. Explanations of how the rule works, what
  its options do, exceptions and usage advice belong in the bold description above the code block.

## Presets override core rules for TypeScript files

`typescript-eslint/recommendedTypeChecked` comes last, so for TypeScript files it turns off core
rules that the compiler covers and raises others to `"error"`. A level set in the base config
therefore does not necessarily apply to `.ts` files. Check the effective level per file type:

```sh
npx eslint --print-config x.js
npx eslint --print-config x.ts
```

## Including presets

Spread a preset's rules into the `rules` key (`...js.configs.recommended.rules`). Spreading the whole
preset object into a config object that has its own `rules` key replaces the preset's rules.

## Verification

Run `npx eslint .` after every config change. The repository lints itself with its own config.

## Releases

The version in `package.json` is only raised for a release. Pushing a `v*.*.*` tag triggers
`.github/workflows/release.yml`, which publishes the package.
