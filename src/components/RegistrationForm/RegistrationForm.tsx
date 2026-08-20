import type { FormEvent, FormHTMLAttributes } from 'react'
import { useId, useState } from 'react'
import type { FieldErrors, RegistrationFields } from '../../auth'
import { hasErrors, validateRegistration } from '../../auth'
import { Button } from '../Button'
import styles from './RegistrationForm.module.css'

export interface RegisteredUser {
  name: string
  email: string
}

export interface RegistrationFormProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  onRegister?: (user: RegisteredUser) => void
}

const EMPTY_FIELDS: RegistrationFields = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
}

/**
 * Acme registration form with client-side input validation.
 *
 * Errors are associated with their fields via aria-describedby so they are
 * announced to assistive tech instead of native browser validation popups.
 */
export function RegistrationForm({ onRegister, className, ...rest }: RegistrationFormProps) {
  const nameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const confirmId = useId()
  const nameErrorId = useId()
  const emailErrorId = useId()
  const passwordErrorId = useId()
  const confirmErrorId = useId()

  const [fields, setFields] = useState<RegistrationFields>(EMPTY_FIELDS)
  const [errors, setErrors] = useState<
    FieldErrors<'name' | 'email' | 'password' | 'confirmPassword'>
  >({})

  function updateField<K extends keyof RegistrationFields>(key: K, value: string) {
    setFields((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateRegistration(fields)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    onRegister?.({
      name: fields.name.trim(),
      email: fields.email.trim().toLowerCase(),
    })
  }

  return (
    <form
      className={[styles.form, className].filter(Boolean).join(' ')}
      aria-label="Create an account"
      noValidate
      onSubmit={handleSubmit}
      {...rest}
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor={nameId}>
          Name
        </label>
        <input
          id={nameId}
          className={[styles.input, errors.name ? styles.inputError : '']
            .filter(Boolean)
            .join(' ')}
          type="text"
          name="name"
          autoComplete="name"
          value={fields.name}
          onChange={(event) => updateField('name', event.target.value)}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? nameErrorId : undefined}
        />
        {errors.name ? (
          <p id={nameErrorId} className={styles.error}>
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={emailId}>
          Email
        </label>
        <input
          id={emailId}
          className={[styles.input, errors.email ? styles.inputError : '']
            .filter(Boolean)
            .join(' ')}
          type="email"
          name="email"
          autoComplete="email"
          value={fields.email}
          onChange={(event) => updateField('email', event.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? emailErrorId : undefined}
        />
        {errors.email ? (
          <p id={emailErrorId} className={styles.error}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={passwordId}>
          Password
        </label>
        <input
          id={passwordId}
          className={[styles.input, errors.password ? styles.inputError : '']
            .filter(Boolean)
            .join(' ')}
          type="password"
          name="password"
          autoComplete="new-password"
          value={fields.password}
          onChange={(event) => updateField('password', event.target.value)}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? passwordErrorId : undefined}
        />
        {errors.password ? (
          <p id={passwordErrorId} className={styles.error}>
            {errors.password}
          </p>
        ) : null}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={confirmId}>
          Confirm password
        </label>
        <input
          id={confirmId}
          className={[styles.input, errors.confirmPassword ? styles.inputError : '']
            .filter(Boolean)
            .join(' ')}
          type="password"
          name="confirmPassword"
          autoComplete="new-password"
          value={fields.confirmPassword}
          onChange={(event) => updateField('confirmPassword', event.target.value)}
          aria-invalid={Boolean(errors.confirmPassword)}
          aria-describedby={errors.confirmPassword ? confirmErrorId : undefined}
        />
        {errors.confirmPassword ? (
          <p id={confirmErrorId} className={styles.error}>
            {errors.confirmPassword}
          </p>
        ) : null}
      </div>

      <Button type="submit">Create account</Button>
    </form>
  )
}
