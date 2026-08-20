import { hasErrors, validateLogin } from './validation'

export interface AuthUser {
  email: string
}

export type AuthResult =
  | { ok: true; user: AuthUser }
  | {
      ok: false
      error: string
      fieldErrors?: ReturnType<typeof validateLogin>
    }

/** Demo account used by client-side auth in this workshop app. */
export const DEMO_USER_EMAIL = 'ada@acme.test'
const DEMO_USER_PASSWORD = 'correct1horse'

export function authenticate(email: string, password: string): AuthResult {
  const fieldErrors = validateLogin({ email, password })
  if (hasErrors(fieldErrors)) {
    return { ok: false, error: 'Please fix the errors below.', fieldErrors }
  }

  const normalized = email.trim().toLowerCase()
  if (normalized !== DEMO_USER_EMAIL || password !== DEMO_USER_PASSWORD) {
    return { ok: false, error: 'Invalid email or password.' }
  }

  return { ok: true, user: { email: DEMO_USER_EMAIL } }
}
