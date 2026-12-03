<script setup lang="tsx">
import { type DrawerProps, ElDrawer } from 'element-plus'

export type XDrawerProps = DrawerProps

const props = defineProps<XDrawerProps>()

const visible = defineModel<boolean>()
</script>

<template>
  <ElDrawer  v-bind="props"
    v-model="visible"></ElDrawer>
</template>
