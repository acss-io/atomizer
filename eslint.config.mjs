import react from '@eslint-react/eslint-plugin';
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import globals from 'globals';

export default defineConfig([
    globalIgnores([
        // directories
        '**/coverage/',
        '**/bin/',
        '**/artifacts/',
        '**/dist/',
        '**/dist-*/',

        // docs
        'docs/assets/js/',
        'docs/_site/',
        '**/vendor/',

        // webpack-atomizer-loader
        '**/bundle.js',
    ]),
    {
        files: ['**/*.{js,cjs,mjs,jsx}'],
        extends: [
            js.configs.recommended,
            react.configs.recommended,
            react.configs['disable-naming-convention'],
            prettier,
        ],
        languageOptions: {
            ecmaVersion: 'latest',
            globals: {
                ...globals.browser,
                ...globals.es2020,
                ...globals.jest,
                ...globals.mocha,
                ...globals.node,
            },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true,
                },
            },
            sourceType: 'module',
        },
        rules: {
            'no-else-return': 2,
            'no-extend-native': 2,
            'no-eval': 2,
            'no-iterator': 2,
            'no-proto': 2,
            'no-useless-constructor': 2,
            'no-useless-escape': 0,
            'no-useless-rename': 2,
            'no-var': 2,
            'prefer-destructuring': 2,
            'prefer-const': 2,
            'prefer-rest-params': 2,
            'prefer-template': 2,
            'rest-spread-spacing': 2,
            '@eslint-react/dom-no-unknown-property': 2,
            '@eslint-react/dom-no-unsafe-target-blank': 2,
            semi: [2, 'always'],
        },
    },
]);
