import type { FormEvent, FormHTMLAttributes } from 'react'
import { useId, useState } from 'react'
import { authenticate } from '../../auth'
import type { AuthUser, FieldErrors } from '../../auth'
import { Button } from '../Button'
import styles from './LoginForm.module.css'

export interface LoginFormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  onSuccess?: (user: AuthUser) => void
}

/**
 * Acme sign-in form.
 *
 * Client-side authentication for the workshop demo. Field errors are wired
 * with aria-invalid / aria-describedby so screen readers announce them.
 */
export function LoginForm({ onSuccess, className, ...rest }: LoginFormProps) {
  const emailId = useId()
  const passwordId = useId()
  const emailErrorId = useId()
  const passwordErrorId = useId()
  const formErrorId = useId()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<'email' | 'password'>>({})
  const [formError, setFormError] = useState<string | undefined>()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = authenticate(email, password)

    if (!result.ok) {
      setFieldErrors(result.fieldErrors ?? {})
      setFormError(result.error)
      return
    }

    setFieldErrors({})
    setFormError(undefined)
    onSuccess?.(result.user)
  }

  return (
    <form
      className={[styles.form, className].filter(Boolean).join(' ')}
      aria-label="Sign in"
      aria-describedby={formError ? formErrorId : undefined}
      noValidate
      onSubmit={handleSubmit}
      {...rest}
    >
      {formError ? (
        <p id={formErrorId} className={styles.error} role="alert">
          {formError}
        </p>
      ) : null}

      <div className={styles.field}>
        <label className={styles.label} htmlFor={emailId}>
          Email
        </label>
        <input
          id={emailId}
          className={[styles.input, fieldErrors.email ? styles.inputError : '']
            .filter(Boolean)
            .join(' ')}
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? emailErrorId : undefined}
        />
        {fieldErrors.email ? (
          <p id={emailErrorId} className={styles.error}>
            {fieldErrors.email}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={passwordId}>
          Password
        </label>
        <input
          id={passwordId}
          className={[styles.input, fieldErrors.password ? styles.inputError : '']
            .filter(Boolean)
            .join(' ')}
          type="password"
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={fieldErrors.password ? passwordErrorId : undefined}
        />
        {fieldErrors.password ? (
          <p id={passwordErrorId} className={styles.error}>
            {fieldErrors.password}
          </p>
        ) : null}
      </div>

      <Button type="submit">Sign in</Button>
    </form>
  )
}
