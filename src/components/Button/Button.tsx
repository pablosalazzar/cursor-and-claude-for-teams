import type { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual weight of the button. Defaults to 'primary'. */
  variant?: 'primary' | 'secondary' | 'danger'
  /** Content of the button. */
  children: ReactNode
  /** Shown instead of children while an async action is in flight. */
  isLoading?: boolean
}

/**
 * Standard Acme button.
 *
 * Conventions this component follows (see .cursor/rules/frontend-standards.md):
 * - Named export + props interface, not a default export.
 * - Styling via CSS module, colors/spacing pulled from design tokens only.
 * - Accessible by default: native <button>, disabled state wired to aria-disabled,
 *   loading state announced via aria-live so screen readers get feedback.
 */
export function Button({
  variant = 'primary',
  isLoading = false,
  disabled,
  children,
  className,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || isLoading

  return (
    <button
      className={[styles.button, styles[variant], className].filter(Boolean).join(' ')}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-live="polite"
      {...rest}
    >
      {isLoading ? 'Loading…' : children}
    </button>
  )
}
