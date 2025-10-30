// @ts-check
import antfu from '@antfu/eslint-config'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(antfu({
  // ...@antfu/eslint-config options
  // ... common rules
  rules: {
    'no-console': 'warn',
    'antfu/top-level-function': 'off',
  },
  vue: {
    // ..vue rules
    overrides: {
      'object-curly-newline': [
        'error',
        {
          ObjectPattern: {
            multiline: true,
            minProperties: 3,
          },
        },
      ],
      'vue/max-attributes-per-line': [
        'error',
        {
          singleline: {
            max: 1,
          },
          multiline: {
            max: 1,
          },
        },
      ],
    },
  },
  typescript: {
    // ..typescript rules
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/naming-convention': [
      'warn',
      {
        selector: 'property',
        format: null,
      },
      {
        selector: 'default',
        format: ['camelCase', 'PascalCase'],
        leadingUnderscore: 'allow',
      },
      {
        selector: 'variableLike',
        format: ['camelCase', 'UPPER_CASE'],
        leadingUnderscore: 'allow',
      },
      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },
    ],
    '@typescript-eslint/no-enum': 'error',
  },
}),
  // ...your other rules
)
