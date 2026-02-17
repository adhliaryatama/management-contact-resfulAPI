import js from '@eslint/js';
import globals from 'globals';
import json from '@eslint/json';
import css from '@eslint/css';
import prettierPlugin from 'eslint-plugin-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  // javascript
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js, prettier: prettierPlugin },
    extends: ['js/recommended'],
    languageOptions: {
      globals: {
        ...globals.node,
        process: 'readonly',
        __dirname: 'readonly',
        module: 'readonly',
        require: 'readonly',
      },
    },

    // basic rules and prettier
    rules: {
      // run Prettier as ESLint rule
      'prettier/prettier': [
        'error',
        {
          semi: true,
          singleQuote: true,
          trailingComma: 'es5',
          tabWidth: 2,
          printWidth: 100,
          bracketSpacing: true,
          arrowParens: 'always',
          endOfLine: 'lf',
        },
      ],

      semi: 'error',
      'prefer-const': 'warn',
      'arrow-body-style': ['error', 'always'],
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], // variabel tidak terpakai
      'no-undef': 'error', // catch typo variabel
      eqeqeq: 'error', // pakai === bukan ==
      'no-console': 'off', // biar console.log di API bebas

      // promise
      'require-await': 'error', // async function wajib pakai await
      'no-return-await': 'warn', // jangan return await yang tidak perlu
    },
  },

  // json and ignore
  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended'],
  },
  {
    ignores: ['node_modules', 'package-lock.json'],
  },

  // frontend and css
  {
    files: ['**/*.css'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
  },

  // jest
  {
    files: ['test/**/*.js'],
    languageOptions: {
      globals: { ...globals.jest },
    },
  },
]);
