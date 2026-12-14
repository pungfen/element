<script setup lang="tsx">
import { ElInputNumber, type InputNumberProps, useLocale } from 'element-plus'
import { inject, type VNodeChild } from 'vue'

import { useFormItemValidation } from '@/composables/useFormItemValidation'
import { X_LOCALE_CONFIG } from '@/constants'

export type XInputNumberEmits = {
  blur: [e: FocusEvent]
  change: [cur?: number, prev?: number]
  focus: [e: FocusEvent]
}
export type XInputNumberProps = InputNumberProps
export type XInputNumberSlots = {
  prefix: () => VNodeChild
  suffix: () => VNodeChild
}

const props = defineProps<XInputNumberProps>()

defineSlots<XInputNumberSlots>()

const emit = defineEmits<XInputNumberEmits>()

const model = defineModel<number>()

const locale = inject(X_LOCALE_CONFIG)
const { t } = useLocale(locale)

const formItemValidation = useFormItemValidation((label) => {
  if (label && (typeof model.value === 'undefined' || model.value === null)) {
    return t('el.validation.inputNumber', { label })
  }
})

const focus = (e: FocusEvent) => emit('focus', e)
const blur = (e: FocusEvent) => emit('blur', e)
const change = (cur?: number, prev?: number) => {
  emit('change', cur, prev)
  formItemValidation?.validate()
}
</script>

<template>
  <ElInputNumber
    v-bind="{
      ...props,
      placeholder: placeholder ?? t('el.inputNumber.placeholder'),
    }"
    v-model="model"
    @blur="blur"
    @focus="focus"
    @change="change"
  >
    <template v-if="'prefix' in $slots" #prefix>
      <slot name="prefix" />
    </template>

    <template v-if="'suffix' in $slots" #suffix>
      <slot name="suffix" />
    </template>
  </ElInputNumber>
</template>
