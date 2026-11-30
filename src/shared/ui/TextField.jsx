import { forwardRef } from 'react'
import styles from './TextField.module.css'

export const TextField = forwardRef(function TextField({ as = 'input', className, invalid = false, ...props }, ref) {
  const Element = as === 'textarea' ? 'textarea' : 'input'
  return <Element ref={ref} className={[styles.field, className].filter(Boolean).join(' ')}
    aria-invalid={invalid || undefined} {...props} />
})
