# @4mbl/lint

## 1.0.0-beta.44

### Patch Changes

- 7fef5ea: [next] Allow Node.js built-in imports in App Router route handlers.

## 1.0.0-beta.43

### Minor Changes

- 3b4088b: Add the Astro lint preset for frontmatter, embedded scripts, and JavaScript/TypeScript source.

### Patch Changes

- c8b28ab: Allow ambient declaration files without explicit imports or exports.

## 1.0.0-beta.42

### Patch Changes

- e57f990: Support TypeScript 7.1 in the Next.js lint preset.

## 1.0.0-beta.41

### Minor Changes

- 1db764c: Upgrade dependencies

## 1.0.0-beta.40

### Minor Changes

- d1eeab7: Upgrade dependencies

## 1.0.0-beta.39

### Minor Changes

- 861ede5: Add a `reactCompiler` option to the React and Next presets that disables JSX prop allocation warnings for projects using React Compiler. The Next preset can also infer the setting from a plain Next.js config.

## 1.0.0-beta.38

### Minor Changes

- df03dcd: Upgrade dependencies

## 1.0.0-beta.37

### Minor Changes

- 962aaa5: Upgrade dependencies

## 1.0.0-beta.36

### Minor Changes

- c6fb227: Upgrade dependencies

## 1.0.0-beta.35

### Minor Changes

- 5dfaf7e: \[react] Enable react-perf plugin.

## 1.0.0-beta.34

### Minor Changes

- 04a45e8: Upgrade dependencies

## 1.0.0-beta.33

### Minor Changes

- b41093d: Upgrade dependencies

## 1.0.0-beta.32

### Minor Changes

- 02f7629: Upgrade dependencies

## 1.0.0-beta.31

### Minor Changes

- ab2e6d6: [base] Disable eslint/one-var rule

## 1.0.0-beta.30

### Minor Changes

- 10abc93: Upgrade dependencies

## 1.0.0-beta.29

### Minor Changes

- fec850c: Migrate to native React Compiler rules

## 1.0.0-beta.28

### Patch Changes

- cd19ade: Preserve all config properties when extending presets

## 1.0.0-beta.27

### Minor Changes

- 10abc93: Upgrade dependencies

### Patch Changes

- dcfb4b0: [react] Preserve inherited plugins.
- f48a223: [react] Scope JSX rules in React preset

## 1.0.0-beta.26

### Minor Changes

- 10abc93: Upgrade dependencies

## 1.0.0-beta.25

### Minor Changes

- b812b8d: Upgrade dependencies

## 1.0.0-beta.24

### Minor Changes

- c713974: [base] Enable type-check within oxlint
- 87a9f36: Upgrade dependencies

## 1.0.0-beta.23

### Minor Changes

- 09239e5: Upgrade dependencies

## 1.0.0-beta.22

### Minor Changes

- 75f5fe2: Upgrade dependencies

## 1.0.0-beta.21

### Minor Changes

- ae2bb06: [base] Disable unicorn/max-nested-calls rule

## 1.0.0-beta.20

### Minor Changes

- 0a0c233: Upgrade dependencies

## 1.0.0-beta.19

### Minor Changes

- 4d35fb5: [react] Disable react/jsx-no-literals rule

## 1.0.0-beta.18

### Minor Changes

- a50c3f4: Upgrade dependencies

## 1.0.0-beta.17

### Minor Changes

- f0f62f4: Upgrade dependencies

## 1.0.0-beta.16

### Minor Changes

- b303b6f: Upgrade dependencies

## 1.0.0-beta.15

### Minor Changes

- aa95edc: Upgrade dependencies

## 1.0.0-beta.14

### Minor Changes

- e34f9fe: Enable import plugin in base
- 5586655: Disable some import plugin rules in base
- 9b2b412: Disable `no-nodejs-modules` in node

## 1.0.0-beta.13

### Minor Changes

- dd66007: Pin dependencies to ensure future compatibility
- 0feb87d: Remove unused dependencies and inline trivial imports
- 1d98a33: Disable `react/forbid-component-props` and `react/forbid-dom-props` to ensure Tailwind compatibility
- a9085f2: Extend inherited plugins in child presets
- 014d999: Allow `eslint/no-underscore-dangle` for `__dirname` and `__filename` in node

## 1.0.0-beta.12

### Minor Changes

- aee0259: Upgrade dependencies

## 1.0.0-beta.11

### Minor Changes

- 20b3dae: Use native rules for React when possible

## 1.0.0-beta.10

### Minor Changes

- 007a287: Configure more rules to reduce noise
- 007a287: Use native only-export-components rule instead of js plugin
- 007a287: Use correct namespace for Next.js rules

## 1.0.0-beta.9

### Minor Changes

- 491164e: Add --help flag to cli
- 491164e: Fallback to Oxlint config lookup if no preset is passed to CLI and Oxlint config exists within working directory.

## 1.0.0-beta.8

### Minor Changes

- a78f42b: Configure rules to reduce noise

## 1.0.0-beta.7

### Minor Changes

- 7c82f22: Upgrade dependencies

## 1.0.0-beta.6

### Minor Changes

- 0422e86: Upgrade dependencies

## 1.0.0-beta.5

### Minor Changes

- 125b851: Enable most rule categories
- 473bad0: Upgrade dependencies

## 1.0.0-beta.4

### Minor Changes

- 10abc93: Upgrade dependencies

## 1.0.0-beta.3

### Minor Changes

- dd91a0d: Allow direct preset usage with default exports
- dd91a0d: Add `--preset` argument to use any preset directly from the CLI

### Patch Changes

- 51c5a6a: Resolve uiPath from cwd in next preset

## 1.0.0-beta.2

### Minor Changes

- ba4500a: Use named exports for config templates
- ba4500a: Re-export oxlint defineConfig

### Patch Changes

- 2b77e08: Transpile configs to support usage from node_modules

## 1.0.0-beta.1

### Patch Changes

- 2c338b1: Re-export `OxlintConfig` to make config portable

## 1.0.0-beta.0

### Major Changes

- c65e34e: Add CLI to allow default arguments and easier tool migration in the future
- c65e34e: Migrate from eslint to oxlint

## 0.16.0

### Minor Changes

- 6878a35: Upgrade config dependencies

## 0.15.0

### Minor Changes

- 5040323: Upgrade config dependencies

## 0.14.0

### Minor Changes

- 794dbfb: Upgrade config dependencies
- e6a08fd: Upgrade to ESLint 10

## 0.13.0

### Minor Changes

- ac23f1d: Upgrade config dependencies

## 0.12.0

### Minor Changes

- dd16619: Upgrade config dependencies

## 0.11.0

### Minor Changes

- e011cd6: Upgrade config dependencies

## 0.10.0

### Minor Changes

- 774cb2a: Upgrade config dependencies

## 0.9.0

### Minor Changes

- aee78b7: Upgrade config dependencies

## 0.8.0

### Minor Changes

- 152396b: Upgrade config dependencies

## 0.7.0

### Minor Changes

- 8e46d6b: Upgrade config dependencies

### Patch Changes

- 8e46d6b: Re-export types with type-keyword to fix verbatimModuleSyntax

## 0.6.0

### Minor Changes

- 46d0443: Upgrade config dependencies

## 0.5.0

### Minor Changes

- 55c3db6: Export `defineConfig` from eslint
- f7d30bb: Upgrade config dependencies

## 0.4.0

### Minor Changes

- 00cfefd: Add node template

## 0.3.2

### Patch Changes

- df1c48b: Re-export eslint Config type from react template

## 0.3.1

### Patch Changes

- d17fc69: Fix react template export

## 0.3.0

### Minor Changes

- 6d969e6: Add react template
- 6d969e6: Upgrade eslint and config dependencies

## 0.2.1

### Patch Changes

- 3a223fe: Use flat config version of eslint-plugin-react-hooks

## 0.2.0

### Minor Changes

- c4e49f3: Add eslint-plugin-react-hooks
- c4e49f3: Add eslint-config-prettier

## 0.1.1

### Patch Changes

- 2c91355: Move dependencies not to be dev-only

## 0.1.0

### Minor Changes

- 66bbf26: Initial release
