<script lang="tsx">
export const X_COLLAPSE_ITEMS: InjectionKey<XCollapseItemContext[]> =
  Symbol('X_COLLAPSE_ITEMS')
</script>

<script setup lang="tsx" generic="T extends string | number | symbol">
import { createEventHook } from '@vueuse/core'
import { type InjectionKey, provide, reactive, type VNodeChild } from 'vue'

import type { XCollapseItemContext } from '@/components/basic/XCollapseItem.vue'

import { X_COLLAPSE_ITEM_UPDATE_HOOK } from '@/constants'

export interface XCollapseProps<T> {
  sticky?: boolean
}

defineProps<XCollapseProps<T>>()

const slots = defineSlots<{ default?: () => VNodeChild }>()

defineModel<T[]>()

reactive(new WeakMap())
const itemUpdateHook = createEventHook<[string, string]>()
provide(X_COLLAPSE_ITEM_UPDATE_HOOK, itemUpdateHook)

const Content = () => <div>{slots.default?.()}</div>
</script>

<template>
  <Content />
</template>
