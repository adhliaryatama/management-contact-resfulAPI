import js from "@eslint/js";
import globals from "globals";
import json from "@eslint/json";
import css from "@eslint/css";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // javascript
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.node,
        process: "readonly",
        __dirname: "readonly",
        module: "readonly",
        require: "readonly",
      },
    },

    // basic rules
    rules: {
      semi: "error",
      "prefer-const": "warn",
      "arrow-body-style": ["error", "always"],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }], // variabel tidak terpakai
      "no-undef": "error", // catch typo variabel
      eqeqeq: "error", // pakai === bukan ==
      "no-console": "off", // biar console.log di API bebas
    },
  },

  // json and ignore
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  },
  {
    ignores: ["node_modules", "package-lock.json"],
  },

  // frontend and css
  {
    files: ["**/*.css"],
    plugins: { css },
    language: "css/css",
    extends: ["css/recommended"],
  },

  // jest
  {
    files: ["test/**/*.js"],
    languageOptions: {
      globals: { ...globals.jest },
    },
  },
]);
