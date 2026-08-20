import { describe, expect, it } from 'vitest'
import { authenticate, DEMO_USER_EMAIL } from './authenticate'

describe('authenticate', () => {
  it('rejects empty credentials with field errors', () => {
    const result = authenticate('', '')

    expect(result).toEqual({
      ok: false,
      error: 'Please fix the errors below.',
      fieldErrors: {
        email: 'Enter an email address.',
        password: 'Enter a password.',
      },
    })
  })

  it('rejects an unknown email without revealing whether the account exists', () => {
    const result = authenticate('nobody@acme.test', 'correct1horse')

    expect(result).toEqual({ ok: false, error: 'Invalid email or password.' })
  })

  it('rejects the demo user when the password is wrong', () => {
    const result = authenticate(DEMO_USER_EMAIL, 'wrong-password')

    expect(result).toEqual({ ok: false, error: 'Invalid email or password.' })
  })

  it('signs in the demo user with the correct password', () => {
    const result = authenticate(DEMO_USER_EMAIL, 'correct1horse')

    expect(result).toEqual({ ok: true, user: { email: DEMO_USER_EMAIL } })
  })

  it('normalizes email casing and surrounding whitespace', () => {
    const result = authenticate('  ADA@ACME.TEST  ', 'correct1horse')

    expect(result).toEqual({ ok: true, user: { email: DEMO_USER_EMAIL } })
  })
})
