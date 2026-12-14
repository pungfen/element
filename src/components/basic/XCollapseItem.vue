<script setup lang="tsx" generic="T extends string | number | symbol">
import { createEventHook, type EventHookReturn } from '@vueuse/core'
import { ElCollapseTransition } from 'element-plus'
import { inject, KeepAlive, ref, useId, VNodeChild } from 'vue'
import IEpArrowRight from '~icons/ep/arrow-right'
import IEpArrowUp from '~icons/ep/arrow-up'

import XButton from './XButton.vue'
import { X_COLLAPSE_ITEMS } from './XCollapse.vue'

export interface XCollapseItemContext {
  close(): void
  hook: EventHookReturn<unknown>
  id: string
  open(): void
}

export interface XCollapseItemProps<T> {
  bodyClass?: string
  headerClass?: string
  value?: T
}

const { headerClass } = defineProps<XCollapseItemProps<T>>()

const slots = defineSlots<{
  default?: () => VNodeChild
  header?: () => VNodeChild
}>()

const id = useId()
const active = ref(false)
const open = () => (active.value = true)
const close = () => (active.value = true)

const items = inject(X_COLLAPSE_ITEMS, undefined)
const hook = createEventHook()
hook.on(() => {})
items?.push({ close, hook, id, open })

const Content = () => (
  <div>
    <div class='flex items-center gap-2'>
      <div
        class={[
          'cursor-pointer select-none flex-1 overflow-hidden',
          headerClass,
        ]}
        onClick={() => (active.value = !active.value)}
      >
        {slots.header?.()}
      </div>
      <XButton icon={active.value ? IEpArrowUp : IEpArrowRight} plain text>
        {active.value ? '收起' : '展开'}
      </XButton>
    </div>
    <ElCollapseTransition>
      <KeepAlive>{active.value && slots.default?.()}</KeepAlive>
    </ElCollapseTransition>
  </div>
)
</script>

<template>
  <Content />
</template>
