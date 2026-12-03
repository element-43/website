import eslint from '@eslint/js';
import globals from 'globals';
import prettierConfig from 'eslint-config-prettier';
import reactHooksConfig from 'eslint-plugin-react-hooks';
import typescriptConfig from 'typescript-eslint';

/**
 * @type {import('eslint').Linter.Config[]}
 **/
export default [
  eslint.configs.recommended,
  ...typescriptConfig.configs.recommended,
  prettierConfig,
  // custom config
  {
    files: ['**/*.{js,mjs,cjs,ts,tsx}'],
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  {
    ignores: ['.prerender/', 'dist/', 'node_modules/'],
  },
  {
    rules: {
      '@typescript-eslint/no-unused-expressions': 'warn',
      'prefer-const': 'off',
    },
  },
  // type-aware rules, limited to the files tsconfig.json covers
  ...typescriptConfig.config({
    extends: [...typescriptConfig.configs.recommendedTypeChecked],
    files: ['src/**/*.{ts,tsx}', 'test/**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  }),
  // application and test sources
  {
    files: ['src/**/*.{ts,tsx}', 'test/**/*.{ts,tsx}'],
    plugins: {
      ...reactHooksConfig.configs.flat['recommended-latest'].plugins,
    },
    rules: {
      ...reactHooksConfig.configs.flat['recommended-latest'].rules,
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', ignoreRestSiblings: true, varsIgnorePattern: '^_' },
      ],
      'no-restricted-syntax': [
        'error',
        {
          message:
            'Declare interfaces in the unit’s `types/` directory, one per file, and import them with `import type`.',
          selector: 'TSInterfaceDeclaration',
        },
        {
          message:
            'Declare type aliases in the unit’s `types/` directory, one per file, and import them with `import type`.',
          selector: 'TSTypeAliasDeclaration',
        },
      ],
      'sort-imports': ['error', { ignoreCase: true, ignoreDeclarationSort: true }],
    },
  },
  // type definitions declare their own types, by design
  {
    files: ['**/types/**/*.ts', '**/*.d.ts'],
    rules: {
      'no-restricted-syntax': 'off',
    },
  },
  // tests may reach for the escape hatches
  {
    files: ['**/*.test.{ts,tsx}', 'test/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
      'no-restricted-syntax': 'off',
    },
  },
  // prettier last, so it can switch off anything stylistic the configs above turned on
  prettierConfig,
];
