import stylistic from '@stylistic/eslint-plugin'
import pluginVitest from '@vitest/eslint-plugin'
import { vueTsConfigs, withVueTs } from '@vue/eslint-config-typescript'
import prettier from 'eslint-config-prettier/flat'
import perfectionist from 'eslint-plugin-perfectionist'
import vue from 'eslint-plugin-vue'

export default withVueTs(
  {
    scriptLangs: ['ts', 'tsx'],
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.vue'],
  },
  {
    ignores: ['**/dist/**'],
  },

  vue.configs['flat/essential'],
  vueTsConfigs.recommendedTypeChecked,
  stylistic.configs.recommended,
  perfectionist.configs['recommended-natural'],
  prettier,
  pluginVitest.configs.recommended,

  {
    rules: {
      // 以下vue规则为个人编码习惯，不代表vue/ts最佳实践
      'vue/define-macros-order': [
        'error',
        {
          defineExposeLast: false,
          order: ['defineProps', 'defineSlots', 'defineEmits', 'defineModel'],
        },
      ],
      'vue/padding-line-between-blocks': ['error', 'always'],
      'vue/padding-line-between-tags': [
        'error',
        [{ blankLine: 'always', next: '*', prev: '*' }],
      ],
    },
  },

  {
    files: ['__play__/src/**/*.vue'],
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
)
