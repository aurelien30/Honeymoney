import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import prettier from "eslint-config-prettier/flat";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist/**", "**/out/**"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  // Règles des Hooks React, pour le desktop seulement.
  { files: ["desktop/**/*.tsx"], extends: [reactHooks.configs.flat.recommended] },
  //désactive les règles de forme, réservées à Prettier.
  prettier,
);
