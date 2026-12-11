// @ts-nocheck
import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import reactHooks from 'eslint-plugin-react-hooks';
import { type Config, defineConfig, globalIgnores } from 'eslint/config';

export { type Config, defineConfig };

export default defineConfig([
  js.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: (import.meta as any).dirname,
      },
    },
  },
  // The standalone Hooks preset registers the plugin for every linted file.
  ...nextVitals.map((config) => {
    if (!config.plugins?.['react-hooks']) return config;
    const plugins = { ...config.plugins };
    delete plugins['react-hooks'];
    return { ...config, plugins };
  }),
  ...nextTs,
  reactHooks.configs.flat.recommended,
  {
    rules: {
      // Keep the v0 rule set when upstream recommendations change.
      '@next/next/no-location-assign-relative-destination': 'off',
      'react-hooks/component-hook-factories': 'error',
    },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]) satisfies Config[];
