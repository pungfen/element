<script setup lang="tsx">
import type { VNodeChild } from 'vue'

import { type DrawerProps, ElDrawer } from 'element-plus'

export type XDrawerProps = Omit<DrawerProps, 'modelValue'>

const props = defineProps<XDrawerProps>()

defineSlots<{
  default?: () => VNodeChild
  footer?: () => VNodeChild
  header?: () => VNodeChild
}>()

const visible = defineModel<boolean>()
</script>

<template>
  <ElDrawer v-bind="props" v-model="visible">
    <template v-if="'header' in $slots" #header>
      <slot name="header" />
    </template>

    <slot />

    <template v-if="'footer' in $slots" #footer>
      <slot name="footer" />
    </template>
  </ElDrawer>
</template>
