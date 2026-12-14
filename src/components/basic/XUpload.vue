<script setup lang="tsx">
import { ElUpload, type UploadFile, type UploadProps } from 'element-plus'
import { inject, type VNodeChild } from 'vue'

import { X_FORM_ITEM_VALIDATION } from '@/constants'

export interface XUploadProps {
  accept?: string
  action?: string
  beforeUpload?: UploadProps['beforeUpload']
  data?: UploadProps['data']
  disabled?: boolean
  fileList?: UploadProps['fileList']
  limit?: number
  multiple?: boolean
  onPreview?: UploadProps['onPreview']
  onRemove?: UploadProps['onRemove']
  onSuccess?: UploadProps['onSuccess']
  showFileList?: boolean
}

export interface XUploadSlots {
  default: () => VNodeChild
  file: (scope: { file: UploadFile; index: number }) => VNodeChild
  tip: () => VNodeChild
  trigger: () => VNodeChild
}

const props = withDefaults(defineProps<XUploadProps>(), {
  disabled: undefined,
  showFileList: undefined,
})

const slots = defineSlots<XUploadSlots>()

const formItemValidation = inject(X_FORM_ITEM_VALIDATION, undefined)
if (formItemValidation?.required) {
  const { validator } = formItemValidation
  formItemValidation.validator = () => {
    return validator?.()
  }
}

const success: UploadProps['onSuccess'] = (_, uploadFile, uploadFiles) =>
  props.onSuccess?.(_, uploadFile, uploadFiles)

const remove: UploadProps['onRemove'] = (uploadFile, uploadFiles) =>
  props.onRemove?.(uploadFile, uploadFiles)

const preview: UploadProps['onPreview'] = (uploadFile) =>
  props.onPreview?.(uploadFile)
</script>

<template>
  <ElUpload
    v-bind="{
      ...props,
      onPreview: preview,
      onSuccess: success,
      onRemove: remove,
    }"
  >
    <slot />

    <template v-if="'file' in slots" #file="{ file, index }">
      <slot name="file" :file="file" :index="index" />
    </template>

    <template v-if="'tip' in slots" #tip>
      <slot name="tip" />
    </template>

    <template v-if="'trigger' in slots" #trigger>
      <slot name="trigger" />
    </template>
  </ElUpload>
</template>
