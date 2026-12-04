<script setup lang="tsx" generic="D, V, MV extends V | V[]">
import type {
  CascaderComponentProps,
  CascaderNodeValue,
  CascaderOption,
} from 'element-plus'

import { ElCascader, useLocale } from 'element-plus'
import { computed, inject } from 'vue'

import { X_FORM_ITEM_VALIDATION, X_LOCALE_CONFIG } from '@/constants'

export interface XCascaderOptionProps<D, V> {
  children?: D[]
  disabled?: boolean
  label?: number | string
  leaf?: boolean
  value: V
}

export interface XCascaderProps<D, V> {
  clearable?: CascaderComponentProps['clearable']
  data?: D[]
  disabled?: CascaderComponentProps['disabled']
  factory?: (option: D, level: number) => XCascaderOptionProps<D, V>
  filterable?: CascaderComponentProps['filterable']
  placeholder?: CascaderComponentProps['placeholder']
  props?: CascaderComponentProps['props']
  size?: CascaderComponentProps['size']
}

const { data, disabled = undefined } = defineProps<XCascaderProps<D, V>>()

const model = defineModel<MV>()
const locale = inject(X_LOCALE_CONFIG)
const { t } = useLocale(locale)

const options = computed(() => (data ?? []) as CascaderOption[])

const localModel = computed({
  get: () => model.value as CascaderNodeValue,
  set: (value) => (model.value = value as MV),
})

const formItemValidation = inject(X_FORM_ITEM_VALIDATION, undefined)
if (formItemValidation?.required) {
  const { label, validator } = formItemValidation
  formItemValidation.validator = () => {
    if (
      label &&
      (!model.value || (Array.isArray(model.value) && model.value.length === 0))
    ) {
      return t('el.validation.cascader', { label })
    }
    return validator?.()
  }
}
</script>

<template>
  <ElCascader
    v-model="localModel"
    v-bind="{
      clearable,
      disabled,
      filterable,
      size,
      options,
      props,
      placeholder: placeholder ?? t('el.select.placeholder'),
    }"
  />
</template>
