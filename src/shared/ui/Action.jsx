import styles from './Action.module.css'

export function Action({ href, variant = 'primary', className, children, loading = false, disabled = false, ...props }) {
  const controlClass = [styles.action, styles[variant], className].filter(Boolean).join(' ')
  return href
    ? <a href={disabled ? undefined : href} aria-disabled={disabled || undefined} className={controlClass} {...props}>{children}</a>
    : <button className={controlClass} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>{children}</button>
}
