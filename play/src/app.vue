<script lang="tsx">
const DemoBlock = defineComponent(
  (props: { name: string }, { slots }) => {
    return () => (
      <fieldset>
        <ElDivider contentPosition='left'>{props.name}</ElDivider>
        {slots.default?.()}
      </fieldset>
    )
  },
  {
    props: ['name'],
    slots: Object as SlotsType<{
      default(): VNodeChild
    }>,
  },
)
</script>

<script setup lang="tsx">
import {
  XButton,
  XConfigProvider,
  XForm,
  XFormItem,
  XInput,
  XInputNumber,
  XSelect,
} from '@pungfe/element/basic'
import { ElDivider, ElMessage } from 'element-plus'
import {
  defineComponent,
  ref,
  type Ref,
  type SlotsType,
  type VNodeChild,
} from 'vue'
import { type ComponentExposed } from 'vue-component-type-helpers'

interface UserDto {
  age: number
  gender?: string
  name?: string
}
const model = ref({ age: 0 }) as Ref<UserDto>
const form = ref<ComponentExposed<typeof XForm> | null>()
const DemoForm = () => (
  <XForm
    content={({ data }) => (
      <>
        <XFormItem
          content={() => <XInput v-model={data.name} />}
          label='姓名'
          required
        />

        <XFormItem
          content={() => <XInputNumber min={0} v-model={data.age} />}
          label='年龄'
          required
          validator={() => {
            if (model.value.age < 18) {
              return '年龄小于18'
            }
          }}
        />

        <XFormItem
          content={() => (
            <XSelect
              data={[
                { label: '男', value: 'man' },
                { label: '女', value: 'woman' },
              ]}
              factory={(option) => ({
                label: option.label,
                value: option.value,
              })}
              v-model={model.value.gender}
            />
          )}
          label='性别'
          required
        />

        <XFormItem
          content={() => (
            <XButton
              onClick={() => {
                const valid = form.value?.validate()
                ElMessage({
                  message: valid ? '通过' : '不通过',
                  type: valid ? 'success' : 'error',
                })
              }}
            >
              表单校验
            </XButton>
          )}
        />
      </>
    )}
    data={model.value}
    ref={form}
  />
)
</script>

<template>
  <XConfigProvider>
    <div class="flex flex-col">
      <DemoBlock name="XForm">
        <DemoForm />
      </DemoBlock>

      <DemoBlock name="XSelect"> </DemoBlock>
    </div>
  </XConfigProvider>
</template>
