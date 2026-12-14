<script setup lang="tsx" generic="U, PT, QR, D, V, MV extends V | V[]">
import { useDebounceFn } from '@vueuse/core'
import { type Ref } from 'vue'

import { XSelect, type XSelectEvents, type XSelectProps } from '@/basic'

export interface XSelectRequestEvents<PT, QR, V> extends XSelectEvents<V> {
  prepare: [parameters: { path: PT; query: QR }, input?: string]
}

export interface XSelectRequestProps<U, PT, QR, D, V> extends Omit<
  XSelectProps<D, V>,
  'data' | 'supplement'
> {
  request: () => {
    data: Ref<D[]>
    execute: () => PromiseLike<unknown>
    isFetching: Ref<boolean>
    path: Ref<PT>
    query: Ref<QR>
    url: U
  }
  supplement?: (lacks: V[], url: U) => D[] | PromiseLike<D[]>
}

const props = withDefaults(
  defineProps<XSelectRequestProps<U, PT, QR, D, V>>(),
  { disabled: undefined },
)

const emit = defineEmits<XSelectRequestEvents<PT, QR, V>>()

const model = defineModel<MV>()

const { data, execute, isFetching, path, query, url } = props.request()

let executeCounter = 0
const search = useDebounceFn(async (input?: string) => {
  if (executeCounter) {
    emit('prepare', { path: path.value, query: query.value }, input)
    execute()
  }
  executeCounter += 1
})
const supplement =
  props.supplement && ((lacks: V[]) => props.supplement!(lacks, url))

defineExpose({ data, execute, path, query, search, url })
</script>

<template>
  <XSelect
    v-bind="{
      ...props,
      loading: isFetching,
      supplement,
      filterable: remote,
      remoteMethod: search,
      data,
    }"
    v-model="model"
    @blur="$emit('blur', $event)"
    @focus="$emit('focus', $event)"
    @change="$emit('change', $event)"
  />
</template>
