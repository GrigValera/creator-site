export function PaperPlane({ className, size = 24 }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M22 2 1.9 9.75a.7.7 0 0 0 .05 1.32l6.03 1.84L10.4 20a.75.75 0 0 0 1.23.3l3.47-3.4 4.87 2.15a.72.72 0 0 0 1-.6L22.9 2.7A.7.7 0 0 0 22 2Z"/><path fill="var(--plane-fold, var(--color-secondary-active))" d="m8 12.9 11.16-7.87-7.78 10.25-.9 4.9Z"/><path fill="var(--plane-shade, var(--color-surface-dark-hover))" d="m11.38 15.28 3.72 1.62-4.32 3.78Z"/>
  </svg>
}
