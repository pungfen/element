<script setup lang="tsx" generic="T extends CheckboxValueType">
import {
  type CheckboxProps,
  type CheckboxValueType,
  ElCheckbox,
  useLocale,
} from 'element-plus'
import { inject } from 'vue'

import { X_FORM_ITEM_VALIDATION, X_LOCALE_CONFIG } from '@/constants'

export type XCheckboxProps = Omit<CheckboxProps, 'modelValue'>

const props = withDefaults(defineProps<XCheckboxProps>(), {
  disabled: undefined,
})

defineEmits<{
  blur: [e: FocusEvent]
  focus: [e: FocusEvent]
}>()

const model = defineModel<T>()

const locale = inject(X_LOCALE_CONFIG)
const { t } = useLocale(locale)

const formItemValidation = inject(X_FORM_ITEM_VALIDATION, undefined)
if (formItemValidation?.required) {
  const { label, validator } = formItemValidation
  formItemValidation.validator = () => {
    if (label && !model.value) {
      return t('el.validation.input', { label })
    }
    return validator?.()
  }
}
</script>

<template>
  <ElCheckbox v-bind="{ ...props }" v-model="model" />
</template>
