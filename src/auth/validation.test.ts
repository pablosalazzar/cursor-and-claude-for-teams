import { describe, expect, it } from 'vitest'
import {
  hasErrors,
  validateEmail,
  validateLogin,
  validateName,
  validatePassword,
  validateRegistration,
} from './validation'

describe('validateEmail', () => {
  it('requires an email address', () => {
    expect(validateEmail('   ')).toBe('Enter an email address.')
  })

  it('rejects a value that is not an email', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address.')
  })

  it('accepts a well-formed email', () => {
    expect(validateEmail(' ada@acme.test ')).toBeUndefined()
  })
})

describe('validatePassword', () => {
  it('requires a password', () => {
    expect(validatePassword('')).toBe('Enter a password.')
  })

  it('accepts any non-empty password when strength is not required', () => {
    expect(validatePassword('x')).toBeUndefined()
  })

  it('enforces length and a letter plus a number when strength is required', () => {
    expect(validatePassword('short', { requireStrength: true })).toBe(
      'Password must be at least 8 characters.',
    )
    expect(validatePassword('longenough', { requireStrength: true })).toBe(
      'Password must include at least one letter and one number.',
    )
    expect(validatePassword('correct1horse', { requireStrength: true })).toBeUndefined()
  })
})

describe('validateName', () => {
  it('requires a name of at least two characters', () => {
    expect(validateName(' ')).toBe('Enter your name.')
    expect(validateName('A')).toBe('Name must be at least 2 characters.')
    expect(validateName(' Ada ')).toBeUndefined()
  })
})

describe('validateLogin', () => {
  it('returns field errors for missing credentials', () => {
    expect(validateLogin({ email: '', password: '' })).toEqual({
      email: 'Enter an email address.',
      password: 'Enter a password.',
    })
  })

  it('returns no errors for filled, well-formed credentials', () => {
    expect(hasErrors(validateLogin({ email: 'ada@acme.test', password: 'secret' }))).toBe(
      false,
    )
  })
})

describe('validateRegistration', () => {
  const valid = {
    name: 'Ada Lovelace',
    email: 'ada@acme.test',
    password: 'correct1horse',
    confirmPassword: 'correct1horse',
  }

  it('returns no errors for a complete, valid registration', () => {
    expect(hasErrors(validateRegistration(valid))).toBe(false)
  })

  it('requires password confirmation to match', () => {
    expect(
      validateRegistration({ ...valid, confirmPassword: 'other1pass' }).confirmPassword,
    ).toBe('Passwords do not match.')
  })
})
