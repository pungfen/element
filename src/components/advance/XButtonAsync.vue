<script setup lang="tsx">
import { type XButtonProps } from '@/basic'

export interface XButtonAsyncProps extends XButtonProps {
  action?: () => PromiseLike<unknown> | unknown
}

const {
  action,
  disabled = undefined,
  link = undefined,
  type = 'primary',
} = defineProps<XButtonAsyncProps>()

const click = useDebounceFn(async () => {
  try {
    await action?.()
  } catch (e) {
    console.log(e)
  }
})

const inTable = inject(X_ELEMENT_IN_TABLE, undefined)
const _link = computed(() => link ?? inTable)
</script>

<template>
  <XButton
    v-bind="{ disabled, icon, type, link: _link, size, text }"
    @click="click"
  >
    <slot />
  </XButton>
</template>
