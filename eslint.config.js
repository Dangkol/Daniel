const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  js.configs.recommended,
  {
    
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: { ...globals.browser }
    },
    rules: {
      "no-unused-vars": ["error", { "vars": "local" }]
    }
  },
  { ignores: ["node_modules/", "eslint.config.js"] }
];
