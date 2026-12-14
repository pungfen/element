import { inject } from 'vue'

import { X_FORM_ITEM_VALIDATION } from '@/constants'

export const useFormItemValidation = (
  _validator?: (label?: string) => string | void,
) => {
  const formItemValidation = inject(X_FORM_ITEM_VALIDATION, undefined)

  if (formItemValidation?.required) {
    const { label, validator } = formItemValidation
    formItemValidation.validator = () => _validator?.(label) ?? validator?.()
  }

  return formItemValidation
}
