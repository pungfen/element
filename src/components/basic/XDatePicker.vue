<script setup lang="tsx" generic="V extends string">
import { type DatePickerProps, ElDatePicker, useLocale } from 'element-plus'
import { computed, inject } from 'vue'

import { useXConfig } from '@/composables/useXConfig'
import {
  X_FORM_ITEM_VALIDATION,
  X_LOCALE_CONFIG,
  X_TABLE_REQUEST_CONFIG_QUERY_UPDATE_HOOK,
} from '@/constants'

export interface XDateConfig {
  teleported?: boolean
  valueFormat?: DatePickerProps['valueFormat']
}

export interface XDatePickerProps extends XDateConfig {
  clearable?: boolean
  disabled?: boolean
  endPlaceholder?: string
  placeholder?: string
  startPlaceholder?: string
  type?: DatePickerProps['type']
  valueFormat?: string
}

const props = withDefaults(defineProps<XDatePickerProps>(), {
  clearable: undefined,
  disabled: undefined,
  type: 'date',
})

defineEmits<{ blur: [e: FocusEvent]; clear: []; focus: [e: FocusEvent] }>()

const model = defineModel<V>()
const start = defineModel<V>('start')
const end = defineModel<V>('end')

const locale = inject(X_LOCALE_CONFIG, undefined)
const { t } = useLocale(locale)

const modelValue = computed({
  get() {
    if (props.type.includes('range') && start.value && end.value) {
      return [start.value, end.value]
    } else if (!props.type.includes('range')) {
      return model.value
    }
    return null
  },
  set(value) {
    if (props.type.includes('range')) {
      start.value = ((value ?? []) as V[])[0]
      end.value = ((value ?? []) as V[])[1]
    } else {
      model.value = value as V
    }
    tableRequestQueryUpdateHook?.trigger()
  },
})

const formItemValidation = inject(X_FORM_ITEM_VALIDATION, undefined)
if (formItemValidation?.required) {
  const { label, validator } = formItemValidation
  formItemValidation.validator = () => {
    if (label && props.type.includes('range') && (!start.value || !end.value)) {
      return t('el.validation.datepicker', { label })
    } else if (label && !props.type.includes('range') && !model.value) {
      return t('el.validation.datepicker', { label })
    }
    return validator?.()
  }
}

const tableRequestQueryUpdateHook = inject(
  X_TABLE_REQUEST_CONFIG_QUERY_UPDATE_HOOK,
  undefined,
)

const config = useXConfig('datePicker')
</script>

<template>
  <ElDatePicker
    v-bind="{
      ...props,
      endPlaceholder: props.valueFormat ?? t('el.datepicker.endPlaceholder'),
      placeholder: props.valueFormat ?? t('el.datepicker.placeholder'),
      startPlaceholder:
        props.valueFormat ?? t('el.datepicker.startPlaceholder'),
      valueFormat: props.valueFormat ?? config?.valueFormat,
    }"
    v-model="modelValue"
    @blur="$emit('blur', $event)"
    @focus="$emit('focus', $event)"
    @clear="$emit('clear')"
  />
</template>
