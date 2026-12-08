<script setup lang="tsx">
import { ElPopover, type PopoverProps } from 'element-plus'
import { type VNodeChild } from 'vue'

export type XPopoverProps = PopoverProps

const props = defineProps<XPopoverProps>()

defineSlots<{
  default?: () => VNodeChild
  reference?: () => VNodeChild
}>()

const visible = defineModel<boolean>()
</script>

<template>
  <ElPopover v-bind="props" v-model="visible">
    <template v-if="'reference' in $slots" #reference>
      <slot name="reference" />
    </template>

    <slot />
  </ElPopover>
</template>
