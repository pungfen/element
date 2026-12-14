## [0.6.6](https://github.com/pungfen/element/compare/v0.6.5...v0.6.6) (2026-06-26)

## 1.0.3

### Patch Changes

- a3f24e0: fix some components default props

## 1.0.2

### Patch Changes

- 7a36641: fix `XTableRequest` query update hook

## 1.0.1

### Patch Changes

- 4999d7b: add `TableRequestConfig` query update Hook.

## 1.0.0

### Major Changes

- a61fdcc: Split the resolver into `XBasicResolver` and `XAdvanceResolver`, replacing the default export and its `advance` option.

## 0.10.2

### Patch Changes

- d74a442: set XForm default props

## 0.10.1

### Patch Changes

- 9d3c19c: set XDialog default props

## 0.10.0

### Minor Changes

- 70551cd: Add the XDrawer component and expose it through the basic entry and resolver.

## 0.9.7

### Patch Changes

- 2a2345b: Preserve Element Plus button defaults and forward the disabled state to OSS uploads.

## 0.9.6

### Patch Changes

- b73b97e: Update the minimum supported Vue version to 3.5.46 and upgrade the pnpm tooling.

## 0.9.5

### Patch Changes

- f79c23b: Expose and forward Element Plus props in the button, dialog, and form components.

## 0.9.4

### Patch Changes

- fa83753: Upgrade Vue, Element Plus, and workspace tooling dependencies.

## 0.9.3

### Patch Changes

- 6ae4152: support selectable rows in XTableRequestConfig

## 0.9.2

### Patch Changes

- 1b4153c: add optional selection columns to XTableRequestConfig

## 0.9.1

### Patch Changes

- 479a1ce: feat(basic): add keydown event passthrough on Input

## 0.9.0

### Minor Changes

- eca237b: Expose `clearSelection` method on `XTableRequest` component, allowing parent components to programmatically clear table selections.

## 0.8.2

### Patch Changes

- 3c7f08c: fix(basic): correct InputNumber required validation for zero value

## 0.8.1

### Patch Changes

- 56fb1b8: fix(basic): add clear event and fix range value clearing in DatePicker

## 0.8.0

### Minor Changes

- 7079ed3: feat(advance): add fit prop passthrough to XTableRequestConfig

## 0.7.0

### Minor Changes

- ec6099e: Replace XTableFlex with XTable in XTableRequestConfig and use `useElementSize` for dynamic height. Expose `scrollBarRef` (replaces `container`) from XTableFlex and `table` ref from XTableRequestConfig. Add `rowClassName`, `rowStyle` props and `rowClick`, `rowDblclick`, `selectionChange` events.

## 0.6.9

### Patch Changes

- 5aed5b2: Expose `scrollBarRef` from XTable and forward full `ScrollbarScrollEvent` in `@scroll` event instead of only `{scrollLeft, scrollTop}`.

## 0.6.8

### Patch Changes

- b464fbb: 暴露 XTableFlex 组件的 container 引用

## 0.6.7

### Patch Changes

- 10f54d7: 补充 Table 组件 scroll 事件在 advance 表格中的透传

### Features

- **Table.vue:** 新增 onScroll 监听事件 ([1bf39f9](https://github.com/pungfen/element/commit/1bf39f9c03bbfc72236d3e1d8f4f8f81715e5b54))
