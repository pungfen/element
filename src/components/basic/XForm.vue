<script setup lang="tsx" generic="D extends object">
import { ElForm, type FormInstance } from 'element-plus'
import { computed, provide, ref, type VNodeChild } from 'vue'

import { X_ELEMENT_IN_FORM, X_FORM_VALIDATIONS } from '@/constants'

import type { XFormItemValidation } from './XFormItem.vue'

export interface XFormProps<D> {
  content?: (scope: { data: D }) => VNodeChild
  data?: D
  disabled?: boolean

  inline?: boolean
  labelPosition?: string
  labelSuffix?: string
  labelWidth?: number | string
}

const props = withDefaults(defineProps<XFormProps<D>>(), {
  disabled: undefined,
})

const formProps = computed(() =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key]) => key !== 'content' && key !== 'data' && key !== 'model',
    ),
  ),
)

const form = ref<FormInstance | null>()

const Content = () => props.content?.({ data: (props.data ?? {}) as D })

provide(X_ELEMENT_IN_FORM, true)

const validations = [] as XFormItemValidation[]
provide(X_FORM_VALIDATIONS, validations)
const validate = () => validations.every((item) => item.validate())
const clearValidate = () => validations.forEach((it) => it.clearValidate())
const resetFields = () => {
  clearValidate()
  form.value?.resetFields()
}

defineExpose({
  clearValidate,
  data: computed(() => props.data),
  resetFields,
  validate,
})
</script>

<template>
  <ElForm ref="form" v-bind="formProps" :model="props.data" @submit.prevent>
    <Content />
  </ElForm>
</template>
