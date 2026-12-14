<script setup lang="tsx" generic="MV extends string | number">
import { ElInput, useLocale } from 'element-plus'
import { inject, type VNodeChild } from 'vue'

import { useFormItemValidation } from '@/composables/useFormItemValidation'
import {
  X_LOCALE_CONFIG,
  X_TABLE_REQUEST_CONFIG_QUERY_UPDATE_HOOK,
} from '@/constants'

export type XInputEmits<MV> = {
  blur: [e: FocusEvent]
  change: [e: MV]
  focus: [e: FocusEvent]
  keydown: [e: Event | KeyboardEvent]
}

export interface XInputProps {
  clearable?: boolean
  disabled?: boolean
  placeholder?: string
  rows?: number
}

export type XInputSlots = {
  append: () => VNodeChild
  prefix: () => VNodeChild
  prepend: () => VNodeChild
  suffix: () => VNodeChild
}

const props = withDefaults(defineProps<XInputProps>(), {
  clearable: undefined,
  disabled: undefined,
})
defineSlots<XInputSlots>()
const emit = defineEmits<XInputEmits<MV>>()
const model = defineModel<MV>()

const locale = inject(X_LOCALE_CONFIG)
const { t } = useLocale(locale)

const formItemValidation = useFormItemValidation((label) => {
  if (label && !model.value) {
    return t('el.validation.input', { label })
  }
})

const tableRequestQueryUpdateHook = inject(
  X_TABLE_REQUEST_CONFIG_QUERY_UPDATE_HOOK,
  undefined,
)

const blur = (e: FocusEvent) => {
  emit('blur', e)
  formItemValidation?.validate?.()
}
const focus = (e: FocusEvent) => emit('focus', e)
const change = (value: string) => {
  tableRequestQueryUpdateHook?.trigger()
  emit('change', value as MV)
}
const keydown = (e: Event | KeyboardEvent) => emit('keydown', e)
</script>

<template>
  <ElInput
    v-bind="{ ...props, placeholder: placeholder ?? t('el.input.placeholder') }"
    v-model="model"
    @blur="blur"
    @focus="focus"
    @change="change"
    @keydown="keydown"
  >
    <template v-if="'append' in $slots" #append>
      <slot name="append" />
    </template>

    <template v-if="'prepend' in $slots" #prepend>
      <slot name="prepend" />
    </template>

    <template v-if="'prefix' in $slots" #prefix>
      <slot name="prefix" />
    </template>

    <template v-if="'suffix' in $slots" #suffix>
      <slot name="suffix" />
    </template>
  </ElInput>
</template>
