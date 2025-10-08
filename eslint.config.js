// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook';

import globals from 'globals';
import pluginJs from '@eslint/js';
import pluginStylistic from '@stylistic/eslint-plugin';
import pluginImport from 'eslint-plugin-import';
import parserTypescript from '@typescript-eslint/parser';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import reactRefreshPlugin from 'eslint-plugin-react-refresh';
import parserJsonc from 'jsonc-eslint-parser';
import pluginJsonc from 'eslint-plugin-jsonc';

const jsonRules = {
  ...pluginJs.configs.recommended.rules,
  ...pluginJsonc.configs['recommended-with-json'].rules,

  'jsonc/comma-dangle': ['error', 'never'],
  'jsonc/no-comments': 'off',

  'jsonc/indent': ['error', 2],
};

const jsRules = {
  ...pluginJs.configs.recommended.rules,
  ...pluginStylistic.configs['recommended-flat'].rules,

  'no-redeclare': 'off', // TypeScript環境ではoffに
  'no-empty-pattern': 'off', // 空ブロックは許容する
  'no-unused-vars': 'off',
  'func-style': ['error', 'expression'],
  'no-restricted-syntax': [
    'error',
    {
      // NOTE: constructorはアロー演算子で書けないので許可しないといけないらしい（メソッド構文も許可
      selector: 'FunctionExpression:not(MethodDefinition > FunctionExpression)',
      message: 'function式は禁止です。アロー関数のみ許可します。',
    },
  ],
  'arrow-body-style': ['error', 'always'],
  'prefer-arrow-callback': ['error', { allowNamedFunctions: false }],
  'no-duplicate-imports': 'error',
  '@stylistic/no-empty-pattern': 'off',
  '@stylistic/indent': [
    'warn',
    2,
    {
      // ignoreComments: true,
      // SwitchCase: 1,
    },
  ],
  '@stylistic/multiline-ternary': 'off',
  '@stylistic/semi': ['warn', 'always'],
  '@stylistic/operator-linebreak': [
    'error',
    'before',
    {
      overrides: {
        // '?': 'after',
        // ':': 'after',
      },
    },
  ],
  // js
  '@stylistic/arrow-parens': ['warn', 'always'],
  '@stylistic/quote-props': ['warn', 'as-needed'],
  '@stylistic/function-call-spacing': ['error', 'never'],
  eqeqeq: ['error', 'always'],
};

const tsRules = {
  ...pluginJs.configs.recommended.rules,
  ...pluginStylistic.configs['recommended-flat'].rules,

  ...reactPlugin.configs.recommended.rules,
  ...reactHooksPlugin.configs.recommended.rules,

  '@stylistic/linebreak-style': ['error', 'unix'],
  'no-empty-pattern': 'off',
  quotes: ['warn', 'single'],
  'no-unused-vars': 'off',
  'func-style': ['error', 'expression'],
  'arrow-body-style': ['error', 'always'],
  'prefer-arrow-callback': ['error', { allowNamedFunctions: false }],

  'no-duplicate-imports': 'error',

  '@stylistic/member-delimiter-style': [
    'error',
    {
      multiline: {
        delimiter: 'semi',
        requireLast: true,
      },
      singleline: {
        delimiter: 'semi',
        requireLast: false,
      },
    },
  ],
  '@stylistic/brace-style': ['error', '1tbs'],
  '@stylistic/no-empty-pattern': 'off',

  '@stylistic/indent': [
    'warn',
    2,
    {
      // ignoreComments: true,
      // SwitchCase: 1,
    },
  ],
  '@stylistic/jsx-indent': ['error', 2],
  '@stylistic/jsx-indent-props': ['error', 2],
  '@stylistic/no-tabs': 'error',

  '@stylistic/multiline-ternary': 'off',
  '@stylistic/semi': ['warn', 'always'],
  '@stylistic/operator-linebreak': [
    'error',
    'before',
    {
      overrides: {
        // '?': 'after',
        // ':': 'after',
      },
    },
  ],
  // js
  '@stylistic/arrow-parens': ['warn', 'always'],
  '@stylistic/quote-props': ['warn', 'as-needed'],

  // React
  'react/react-in-jsx-scope': 'off',
  'react/prop-types': 'off',
};

export default [{
  ignores: [
    '**/dist/**',
    'package.json',
    'package-lock.json',
    'node_modules',
    '**/*.html',
    '**/*.css',
  ],
}, {
  files: ['**/*.{json,jsonc}'],
  plugins: {
    '@stylistic': pluginStylistic,
    jsonc: pluginJsonc,
  },
  languageOptions: {
    parser: parserJsonc,
  },
  rules: jsonRules,
}, {
  files: ['**/*.{js,cjs}'],
  plugins: {
    '@stylistic': pluginStylistic,
    import: pluginImport,
  },
  languageOptions: {
    globals: {
      ...globals.browser,
      ...globals.node,
    },
  },
  rules: jsRules,
}, {
  files: ['**/*.{ts,tsx}'],
  plugins: {
    '@stylistic': pluginStylistic,
    import: pluginImport,
    react: reactPlugin,
    'react-hooks': reactHooksPlugin,
    'react-refresh': reactRefreshPlugin,
  },
  languageOptions: {
    parser: parserTypescript,
    parserOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      // project: ['./jsconfig.json'],
    },
    globals: {
      ...globals.browser,
      ...globals.node,
    },
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
  rules: tsRules,
}, ...storybook.configs['flat/recommended']];
