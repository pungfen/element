<script setup lang="tsx">
import type { VNodeChild } from 'vue'

import { type DialogProps, ElDialog } from 'element-plus'

export type XDialogProps = Omit<DialogProps, 'modelValue'>

const props = withDefaults(defineProps<XDialogProps>(), {
  alignCenter: undefined,
  closeOnClickModal: undefined,
  closeOnPressEscape: undefined,
  draggable: undefined,
  lockScroll: undefined,
  modal: undefined,
  overflow: undefined,
  showClose: undefined,
})

defineSlots<{
  default?: () => VNodeChild
  footer?: () => VNodeChild
  header?: () => VNodeChild
}>()

const visible = defineModel<boolean>()
</script>

<template>
  <ElDialog v-bind="props" v-model="visible">
    <template v-if="'header' in $slots" #header>
      <slot name="header" />
    </template>

    <slot />

    <template v-if="'footer' in $slots" #footer>
      <slot name="footer" />
    </template>
  </ElDialog>
</template>
