export default [
  {
    ignores: ["node_modules/**", "dist/**", "coverage/**", "docs/planning/**"]
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "module",
      globals: {
        window: "readonly",
        document: "readonly",
        fetch: "readonly",
        console: "readonly",
        URL: "readonly",
        localStorage: "readonly"
      }
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-undef": "error",
      eqeqeq: ["error", "always"],
      "no-var": "error",
      "prefer-const": "error"
    }
  },
  {
    files: ["src/sim/**/*.js"],
    rules: {
      "no-restricted-globals": [
        "error",
        {
          name: "window",
          message: "src/sim/ must stay framework- and DOM-free."
        },
        {
          name: "document",
          message: "src/sim/ must stay framework- and DOM-free."
        },
        {
          name: "localStorage",
          message: "src/sim/ must not access browser storage."
        }
      ],
      "no-restricted-properties": [
        "error",
        {
          object: "Math",
          property: "random",
          message: "Use the seeded PRNG from ctx.rng() for deterministic simulations."
        },
        {
          object: "Date",
          property: "now",
          message: "Use virtual simulation clockMs instead of wall-clock Date.now()."
        }
      ]
    }
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      globals: {
        process: "readonly"
      }
    }
  }
];
