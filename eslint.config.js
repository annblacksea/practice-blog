module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  settings: {
    react: {
      version: "detect", // автоматически определяет версию React
    },
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:jsx-a11y/recommended",
    "plugin:prettier/recommended", // интеграция с Prettier
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:jsx-a11y/recommended",
    "plugin:styled-components-a11y/recommended",
    "plugin:prettier/recommended",
  ],
  plugins: ["react", "react-hooks", "jsx-a11y", "prettier"],
  rules: {
    // 🔧 Совместимость с современным React
    "react/react-in-jsx-scope": "off",
    "react/jsx-uses-react": "off",

    // 💅 Форматирование через Prettier
    "prettier/prettier": [
      "error",
      {
        endOfLine: "lf",
      },
    ],

    // 🧹 Общие правила
    "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    "no-console": "off", // можешь поставить "warn" для продакшена
    "react/prop-types": "off", // если используешь TypeScript — обязательно off
  },
};
