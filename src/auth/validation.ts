export interface LoginFields {
  email: string
  password: string
}

export interface RegistrationFields extends LoginFields {
  name: string
  confirmPassword: string
}

export type FieldErrors<T extends string> = Partial<Record<T, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim()
  if (!trimmed) return 'Enter an email address.'
  if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.'
  return undefined
}

export function validatePassword(
  password: string,
  options: { requireStrength?: boolean } = {},
): string | undefined {
  if (!password) return 'Enter a password.'
  if (options.requireStrength) {
    if (password.length < 8) return 'Password must be at least 8 characters.'
    if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      return 'Password must include at least one letter and one number.'
    }
  }
  return undefined
}

export function validateName(name: string): string | undefined {
  const trimmed = name.trim()
  if (!trimmed) return 'Enter your name.'
  if (trimmed.length < 2) return 'Name must be at least 2 characters.'
  return undefined
}

export function validateLogin(fields: LoginFields): FieldErrors<'email' | 'password'> {
  const errors: FieldErrors<'email' | 'password'> = {}
  const emailError = validateEmail(fields.email)
  const passwordError = validatePassword(fields.password)
  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError
  return errors
}

export function validateRegistration(
  fields: RegistrationFields,
): FieldErrors<'name' | 'email' | 'password' | 'confirmPassword'> {
  const errors: FieldErrors<'name' | 'email' | 'password' | 'confirmPassword'> = {}
  const nameError = validateName(fields.name)
  const emailError = validateEmail(fields.email)
  const passwordError = validatePassword(fields.password, { requireStrength: true })
  if (nameError) errors.name = nameError
  if (emailError) errors.email = emailError
  if (passwordError) errors.password = passwordError

  if (!fields.confirmPassword) {
    errors.confirmPassword = 'Confirm your password.'
  } else if (fields.confirmPassword !== fields.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0
}
