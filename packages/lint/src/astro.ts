import { defineConfig, type OxlintConfig } from 'oxlint';
import { baseConfig } from './base.js';
import { extendConfig } from './config.js';

type AstroOptions = {};

function astroConfig(options?: Partial<AstroOptions>) {
  return extendConfig(baseConfig(options), {
    env: {
      browser: true,
      node: true,
    },
    rules: {
      // Astro supports server-side Node.js imports as well as browser scripts.
      'import/no-nodejs-modules': 'off',
    },
    ignorePatterns: ['.astro/**', 'dist/**'],
    overrides: [
      {
        files: ['**/*.astro'],
        rules: {
          // Frontmatter and embedded scripts have different module semantics.
          'eslint/no-implicit-globals': 'off',
          'import/unambiguous': 'off',
          'unicorn/prefer-module': 'off', // Astro frontmatter allows early returns
          // Astro components and file-based routes can use different naming conventions.
          'unicorn/filename-case': 'off',
        },
      },
      {
        files: ['**/env.d.ts'],
        rules: {
          'import/unambiguous': 'off',
          'typescript/triple-slash-reference': 'off',
        },
      },
    ],
  });
}

export { type OxlintConfig, defineConfig, astroConfig };

export default astroConfig();
