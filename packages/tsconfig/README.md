# @4mbl/tsconfig

> Strict TypeScript configuration for various environments.

- [Usage](#usage)
- [Available presets](#available-presets)
  - [Base (tsconfig)](#base-tsconfig)
  - [Node (tsconfig)](#node-tsconfig)
  - [Node-TS (tsconfig)](#node-ts-tsconfig)
  - [Bun (tsconfig)](#bun-tsconfig)
  - [Browser (tsconfig)](#browser-tsconfig)
  - [Next (tsconfig)](#next-tsconfig)
  - [Vite React (app | node)](#vite-react-app--node)
  - [Astro](#astro-tsconfig)
  - [Cloudflare Workers](#cloudflare-workers-tsconfig)
- [Versioning](#versioning)

---

## Usage

Install the [`@4mbl/tsconfig`](https://www.npmjs.com/package/@4mbl/tsconfig) npm package.

```shell
npm install -D @4mbl/tsconfig
```

Install the type definitions required by your environment:

```shell
# When using /node, /node-ts, /next, or /vite-react/node preset
npm install -D @types/node

# When using /bun preset
bun add -D @types/bun
```

Create a `tsconfig.json` file in the root of your project and extend the desired `tsconfig` preset.

```jsonc
{
  "extends": "@4mbl/tsconfig/node",
  // your custom configuration...
}
```

## Available presets

These are the currently available `tsconfig` presets.

### Base (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/dist/base.json)</kbd>)

This is the base `tsconfig` file that is used by the other presets. It contains common configuration for TypeScript with minimal environment-specific configuration. Extend `@4mbl/tsconfig/base` when defining a custom environment.

### Node (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/node.json)</kbd>)

Extends the base preset with configuration specific to Node.js.

### Node-TS (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/node-ts.json)</kbd>)

Extends the node preset with configuration for TypeScript-only projects.

### Bun (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/bun.json)</kbd>)

Extends the base preset with configuration specific to Bun.

### Browser (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/browser.json)</kbd>)

Extends the base preset with configuration specific to browser and React applications.

### Next (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/next.json)</kbd>)

Extends the base preset with configuration from the Next.js app template.

[Next.js does not yet support tsconfig template variables](https://github.com/vercel/next.js/issues/70912), so you need to override the paths manually on the `tsconfig.json` file of your project.

```jsonc
{
  "extends": "@4mbl/tsconfig/next",
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"],
    },
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"],
}
```

### Vite React (<kbd>[app](https://unpkg.com/@4mbl/tsconfig@latest/vite-react/app.json)</kbd> | <kbd>[node](https://unpkg.com/@4mbl/tsconfig@latest/vite-react/node.json)</kbd>)

Extends the base preset with configuration from Vite's `react-ts` preset.

Vite uses seperate `tsconfig` files for the application and the node environment. So you need to have three files in total:

**`tsconfig.json`**

```jsonc
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" },
  ],
}
```

**`tsconfig.app.json`**

```jsonc
{
  "extends": "@4mbl/tsconfig/vite-react/app",
}
```

**`tsconfig.node.json`**

```jsonc
{
  "extends": "@4mbl/tsconfig/vite-react/node",
}
```

### Astro (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/dist/astro.json)</kbd>)

Extends the base template with Astro's bundler settings and JSX preservation. With TypeScript 7.1 or later, the content mapper checks `.astro` components directly.

With Astro installed, install TypeScript 7.1 or later and the content mapper in your project:

```shell
npm install -D typescript@^7.1.0 @astrojs/ts-content-mapper
```

```jsonc
{
  "extends": "@4mbl/tsconfig/astro",
}
```

Generate Astro's types before typechecking. The `--runExternalCode` flag explicitly authorizes TypeScript to execute the content mapper.

```shell
astro sync && tsc --noEmit --runExternalCode
```

For projects that also use JSX frameworks, configure `jsx` and `jsxImportSource` as required by the framework.

### Cloudflare Workers (<kbd>[tsconfig](https://unpkg.com/@4mbl/tsconfig@latest/dist/cloudflare.json)</kbd>)

Extends the base template for Workers bundled by Wrangler. It uses ES module syntax, bundler resolution and the generated Worker runtime types. Wrangler handles emission.

```jsonc
{
  "extends": "@4mbl/tsconfig/cloudflare",
}
```

Generate `worker-configuration.d.ts` before typechecking:

```shell
wrangler types && tsc --noEmit
```

The preset includes `worker-configuration.d.ts` from the project root. If you override `include`, include the generated declaration file in your project. For Workers using `nodejs_compat`, install `@types/node` and set `types` to `["node"]`. Libraries using `@cloudflare/workers-types` can set `types` to `["@cloudflare/workers-types"]` instead of generating Worker types.

## Versioning

Release numbers use the `major.minor.patch` format. The [changelog](./CHANGELOG.md) groups changes into the same three categories.

- **Major** — Breaking changes to the base preset.
- **Minor** — New presets or breaking changes to individual presets other than the base.
- **Patch** — Small fixes to any preset. These releases are expected to have no downstream impact except where a fix makes a compiler check behave as originally intended.
