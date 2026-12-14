import type { ComponentResolver } from 'unplugin-vue-components'

const base = ['element-plus/es/components/base/style/css']

const XBasicResolve: Record<string, string[]> = {
  XButton: [...base, 'element-plus/es/components/button/style/css'],
  XCascader: [...base, 'element-plus/es/components/cascader/style/css'],
  XCheckbox: [...base, 'element-plus/es/components/checkbox/style/css'],
  XCollapse: [
    ...base,
    'element-plus/es/components/collapse-transition/style/css',
  ],
  XConfigProvider: [],
  XDatePicker: [
    ...base,
    'element-plus/es/components/date-picker/style/css',
    'element-plus/es/components/date-picker-panel/style/css',
  ],
  XDialog: [...base, 'element-plus/es/components/dialog/style/css'],
  XDrawer: [...base, 'element-plus/es/components/drawer/style/css'],
  XForm: [...base, 'element-plus/es/components/form/style/css'],
  XFormItem: [...base, 'element-plus/es/components/form-item/style/css'],
  XInput: [...base, 'element-plus/es/components/input/style/css'],
  XInputNumber: [...base, 'element-plus/es/components/input-number/style/css'],
  XPagination: [...base, 'element-plus/es/components/pagination/style/css'],
  XSelect: [...base, 'element-plus/es/components/select/style/css'],
  XTable: [
    ...base,
    'element-plus/es/components/table/style/css',
    'element-plus/es/components/table-column/style/css',
  ],
  XTabPane: [...base, 'element-plus/es/components/tab-pane/style/css'],
  XTabs: [...base, 'element-plus/es/components/tabs/style/css'],
  XUpload: [...base, 'element-plus/es/components/upload/style/css'],
}

const XAdvanceResolve: Record<string, string[]> = {
  XButtonAsync: [...XBasicResolve.XButton],
  XButtonConfirm: [
    ...XBasicResolve.XButton,
    'element-plus/es/components/popconfirm/style/css',
  ],
  XCascaderRequest: [...XBasicResolve.XCascader],
  XFormFlex: [...XBasicResolve.XForm],
  XFormRequest: [...XBasicResolve.XForm],
  XRequest: [],
  XSelectRequest: [...XBasicResolve.XSelect],
  XTableConfig: [...XBasicResolve.XSelect],
  XTableFlex: [...XBasicResolve.XTable],
  XTableRequest: [...XBasicResolve.XTable, ...XBasicResolve.XPagination],
  XTableRequestConfig: [
    'element-plus/es/components/switch/style/css',
    ...XBasicResolve.XTable,
    ...XBasicResolve.XPagination,
    ...XBasicResolve.XForm,
    ...XBasicResolve.XFormItem,
  ],
  XUploadOss: [...XBasicResolve.XUpload],
}

export const XBasicResolver = (): ComponentResolver[] => [
  {
    resolve: (name) => {
      if (name in XBasicResolve) {
        return {
          from: '@pungfe/element/basic',
          name,
          sideEffects: XBasicResolve[name],
        }
      }
    },
    type: 'component',
  },
]

export const XAdvanceResolver = (): ComponentResolver[] => [
  {
    resolve: (name) => {
      if (name in XAdvanceResolve) {
        return {
          from: '@pungfe/element/advance',
          name,
          sideEffects: XAdvanceResolve[name],
        }
      }
    },
    type: 'component',
  },
]
