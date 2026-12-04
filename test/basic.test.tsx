import { mount } from '@vue/test-utils'
import { describe, expect, test } from 'vitest'

import { XButton } from '@/basic'

describe('XButton.vue', () => {
  test('props', () => {
    const wrapper = mount(XButton)
    expect(wrapper.props('loading')).toBe(false)
  })

  test('render', async () => {
    const wrapper = mount(XButton)

    expect(wrapper.classes('el-button')).toBe(true)

    await wrapper.setProps({ type: 'primary' })
    expect(wrapper.classes('el-button--primary')).toBe(true)

    await wrapper.setProps({ disabled: true })
    expect(wrapper.classes('is-disabled')).toBe(true)
  })

  test('emit', async () => {
    const wrapper = mount(XButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted()).toHaveProperty('click')
    expect(wrapper.emitted().click).toHaveLength(1)
  })
})
