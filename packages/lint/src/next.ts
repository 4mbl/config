import { readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import process from 'node:process';
import { defineConfig, type OxlintConfig } from 'oxlint';
import type ts from '@typescript/typescript6';
import { extendConfig } from './config.js';
import { type ReactOptions, reactConfig } from './react.js';

type NextOptions = ReactOptions & {
  /**
   * When omitted, checks the working directory for `next.config.js`,
   * `next.config.mjs`, `next.config.ts`, then `next.config.mts` if Node.js native
   * TypeScript is enabled. Auto-detection only enables this option when the
   * exported config object has a top-level `reactCompiler: true`.
   *
   * Set this option explicitly to override detection, for computed or wrapped
   * configs, or when TypeScript is unavailable.
   *
   * @see {@link ReactOptions.reactCompiler}
   */
  reactCompiler?: NonNullable<ReactOptions['reactCompiler']>;

  /**
   * Sets the parent directory of UI components to ignore them in react-refresh.
   * This allows multiple exports from the same file, which is common when using libraries like class-variance-authority.
   *
   * Set to `null` to disable react-refresh suppression for UI components.
   *
   * Defaults to `src/components/ui/`.
   */
  uiPath: string | null;
};

const require = createRequire(import.meta.url);

const NEXT_CONFIG_FILES = [
  'next.config.js',
  'next.config.mjs',
  'next.config.ts',
  ...(process.features.typescript ? ['next.config.mts'] : []),
];

const DEFAULT_OPTIONS: NextOptions = { uiPath: 'src/components/ui/' };

function nextConfig(options?: Partial<NextOptions>) {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const react = reactConfig({
    ...options,
    reactCompiler: options?.reactCompiler ?? hasReactCompilerEnabled(),
  });

  return extendConfig(react, {
    plugins: ['nextjs'],
    rules: {
      'nextjs/google-font-display': 'warn',
      'nextjs/google-font-preconnect': 'warn',
      'nextjs/next-script-for-ga': 'warn',
      'nextjs/no-async-client-component': 'warn',
      'nextjs/no-before-interactive-script-outside-document': 'warn',
      'nextjs/no-css-tags': 'warn',
      'nextjs/no-head-element': 'warn',
      'nextjs/no-html-link-for-pages': 'error',
      'nextjs/no-page-custom-font': 'warn',
      'nextjs/no-styled-jsx-in-document': 'warn',
      'nextjs/no-sync-scripts': 'error',
      'nextjs/no-title-in-document-head': 'warn',
      'nextjs/no-typos': 'warn',
      'nextjs/no-unwanted-polyfillio': 'warn',
      'nextjs/inline-script-id': 'error',
      'nextjs/no-assign-module-variable': 'error',
      'nextjs/no-document-import-in-page': 'error',
      'nextjs/no-duplicate-head': 'error',
      'nextjs/no-head-import-in-document': 'error',
      'nextjs/no-script-component-in-head': 'error',

      // ignores warnings for special exports in page and layout files
      'react/only-export-components': [
        'warn',
        {
          // https://github.com/ArnaudBarre/eslint-plugin-react-refresh/blob/main/src/index.ts
          allowExportNames: [
            // removed in next@16.0.0: https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config#version-history
            // 'experimental_ppr',

            'dynamic',
            'dynamicParams',
            'revalidate',
            'fetchCache',
            'runtime',
            'preferredRegion',
            'maxDuration',
            'metadata',
            'generateMetadata',
            'viewport',
            'generateViewport',
            'generateImageMetadata',
            'generateSitemaps',
            'generateStaticParams',
          ],
        },
      ],
    },
    ignorePatterns: ['.next/**', 'out/**', 'build/**', 'next-env.d.ts'],
    overrides: [
      {
        // App Router route handlers use Node.js by default.
        files: ['app/**/route.{js,ts}', 'src/app/**/route.{js,ts}'],
        rules: {
          'import/no-nodejs-modules': 'off',
        },
      },
      opts.uiPath === null
        ? { files: [], rules: {} }
        : {
            files: [
              `${path.resolve(process.cwd(), opts.uiPath)}/**/*.{js,jsx,mjs,ts,tsx,mts,cts}`.replaceAll(
                '//',
                '/',
              ),
            ],
            rules: {
              'react/only-export-components': 'off',
            },
          },
    ],
  });
}

function hasReactCompilerEnabled() {
  const configPath = NEXT_CONFIG_FILES.find((file) =>
    statSync(file, { throwIfNoEntry: false })?.isFile(),
  );
  if (!configPath) {
    return false;
  }

  const parser = loadTypeScript();
  if (!parser) {
    return false;
  }

  const source = parser.createSourceFile(
    configPath,
    readFileSync(configPath, 'utf8'),
    parser.ScriptTarget.Latest,
  );
  const exported = source.statements
    .map((statement) => getConfigExport(parser, statement))
    .findLast(Boolean);
  if (!exported) {
    return false;
  }

  let config = unwrapExpression(parser, exported);
  if (parser.isIdentifier(config)) {
    const name = config.text;
    const declaration = source.statements
      .filter(parser.isVariableStatement)
      .flatMap((statement) => statement.declarationList.declarations)
      .find(
        (entry) => parser.isIdentifier(entry.name) && entry.name.text === name,
      );
    if (!declaration?.initializer) {
      return false;
    }
    config = unwrapExpression(parser, declaration.initializer);
  }

  if (!parser.isObjectLiteralExpression(config)) {
    return false;
  }

  // Later properties take precedence, including spreads and unknown computed keys.
  for (const property of config.properties.toReversed()) {
    if (parser.isSpreadAssignment(property)) {
      return false;
    }

    const name = parser.isComputedPropertyName(property.name)
      ? unwrapExpression(parser, property.name.expression)
      : property.name;
    if (
      parser.isComputedPropertyName(property.name) &&
      !parser.isStringLiteral(name) &&
      !parser.isNumericLiteral(name)
    ) {
      return false;
    }
    if (
      (parser.isIdentifier(name) || parser.isStringLiteral(name)) &&
      name.text === 'reactCompiler'
    ) {
      return (
        parser.isPropertyAssignment(property) &&
        unwrapExpression(parser, property.initializer).kind ===
          parser.SyntaxKind.TrueKeyword
      );
    }
  }

  return false;
}

function loadTypeScript(): typeof ts | undefined {
  try {
    const parser = require('typescript') as Partial<typeof ts>;
    if (typeof parser.createSourceFile === 'function') {
      return parser as typeof ts;
    }
    return require('@typescript/typescript6') as typeof ts;
  } catch (error) {
    if (
      error instanceof Error &&
      'code' in error &&
      error.code === 'MODULE_NOT_FOUND'
    ) {
      return undefined;
    }
    throw error;
  }
}

function getConfigExport(
  parser: typeof ts,
  statement: ts.Statement,
): ts.Expression | undefined {
  if (parser.isExportAssignment(statement) && !statement.isExportEquals) {
    return statement.expression;
  }
  if (
    parser.isExportDeclaration(statement) &&
    !statement.isTypeOnly &&
    !statement.moduleSpecifier &&
    statement.exportClause &&
    parser.isNamedExports(statement.exportClause)
  ) {
    const defaultExport = statement.exportClause.elements.find(
      (element) => !element.isTypeOnly && element.name.text === 'default',
    );
    const localName = defaultExport?.propertyName;
    return localName && parser.isIdentifier(localName) ? localName : undefined;
  }

  if (!parser.isExpressionStatement(statement)) return;

  const expression = statement.expression;
  if (
    !parser.isBinaryExpression(expression) ||
    expression.operatorToken.kind !== parser.SyntaxKind.EqualsToken
  ) {
    return;
  }

  const target = expression.left;
  if (
    parser.isPropertyAccessExpression(target) &&
    parser.isIdentifier(target.expression) &&
    target.expression.text === 'module' &&
    target.name.text === 'exports'
  ) {
    return expression.right;
  }
}

function unwrapExpression(
  parser: typeof ts,
  expression: ts.Expression,
): ts.Expression {
  while (
    parser.isParenthesizedExpression(expression) ||
    parser.isSatisfiesExpression(expression) ||
    parser.isAsExpression(expression)
  ) {
    expression = expression.expression;
  }
  return expression;
}

export { type OxlintConfig, defineConfig, nextConfig };

export default nextConfig();
