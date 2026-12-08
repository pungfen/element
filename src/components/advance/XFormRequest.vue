<script setup lang="tsx" generic="U, PT, QR, D extends object">
import { useDebounceFn } from '@vueuse/core'
import { type FormInstance } from 'element-plus'
import { computed, type Ref, ref, type VNodeChild } from 'vue'

import { XForm, type XFormProps } from '@/basic'

export interface XFormRequestEvents<PT, QR> {
  prepare: [parameters: { path: PT; query: QR }]
}

export interface XFormRequestProps<U, PT, QR, D> extends Omit<
  XFormProps<D>,
  'data' | 'disabled'
> {
  content?: (scope: { data: D }) => VNodeChild
  disabled?: ((scope: { data: D }) => boolean) | boolean
  request: () => {
    data: Ref<D>
    execute: () => PromiseLike<unknown>
    isFetching: Ref<boolean>
    path: Ref<PT>
    query: Ref<QR>
    url: U
  }
}

const {
  content,
  disabled = undefined,
  labelWidth = 'auto',
  request,
} = defineProps<XFormRequestProps<U, PT, QR, D>>()
const emit = defineEmits<XFormRequestEvents<PT, QR>>()

const { data, execute, isFetching, path, query, url } = request()
const _init = JSON.stringify(data.value)

const _disabled = computed(
  () =>
    isFetching.value ||
    (typeof disabled === 'function'
      ? disabled({ data: data.value })
      : disabled),
)

const form = ref<FormInstance | null>()

const reset = () => (data.value = JSON.parse(_init) as D)

const validate = () => form.value?.validate()
const clearValidate = () => form.value?.clearValidate()
const resetFields = () => {
  reset()
  form.value?.resetFields()
}

const search = useDebounceFn(async () => {
  emit('prepare', { path: path.value, query: query.value })
  execute()
})

const _content = () => content?.({ data: data.value })

defineExpose({ clearValidate, data, reset, resetFields, search, url, validate })
</script>

<template>
  <XForm
    ref="form"
    v-loading="isFetching"
    class="flex flex-1 flex-col gap-2 overflow-hidden"
    v-bind="{
      data,
      disabled: _disabled,
      inline,
      labelPosition,
      labelSuffix,
      labelWidth,
      content: _content,
    }"
  />
</template>
