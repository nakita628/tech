import { defineConfig } from 'oxfmt'

export default defineConfig({
  ignorePatterns: ['**/node_modules/**', '**/doc_build/**'],
  printWidth: 100,
  singleQuote: true,
  semi: false,
})
