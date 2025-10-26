
import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import playwrightPlugin from 'eslint-plugin-playwright';

export default defineConfig([

  {
    files: ['**/*.{js,mjs,cjs}'],
    ignores: [
      'node_modules',
      'dist',
      'build',
      'coverage',
      '.husky',
      '.vscode',
      '.idea'
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      js,
      prettier: prettierPlugin,
    },
    extends: [js.configs.recommended, prettierConfig],
    rules: {
      'no-unused-vars': 'warn',
      'no-undef': 'off',
      'no-dupe-keys': 'error',
      'prettier/prettier': 'error'
    },
  },

  {
    files: [
      'tests/**/*.spec.{js,mjs,cjs}',
      'tests/**/*.test.{js,mjs,cjs}',
      'e2e/**/*.{js,mjs,cjs}'
    ],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      playwright: playwrightPlugin,
    },
    rules: {
      ...playwrightPlugin.configs.recommended.rules,
    },
  },
]);
