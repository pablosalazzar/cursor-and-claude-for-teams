import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { RegistrationForm } from './RegistrationForm'

function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}

function submit() {
  fireEvent.submit(screen.getByRole('form', { name: 'Create an account' }))
}

describe('RegistrationForm', () => {
  it('renders the registration fields', () => {
    render(<RegistrationForm />)

    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByLabelText('Confirm password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Create account' })).toBeInTheDocument()
  })

  it('shows validation errors when required fields are empty', () => {
    const onRegister = vi.fn()
    render(<RegistrationForm onRegister={onRegister} />)

    submit()

    expect(screen.getByText('Enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Enter an email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter a password.')).toBeInTheDocument()
    expect(screen.getByText('Confirm your password.')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true')
    expect(onRegister).not.toHaveBeenCalled()
  })

  it('rejects an invalid email and a weak password', () => {
    const onRegister = vi.fn()
    render(<RegistrationForm onRegister={onRegister} />)

    fill('Name', 'Ada Lovelace')
    fill('Email', 'not-an-email')
    fill('Password', 'short')
    fill('Confirm password', 'short')
    submit()

    expect(screen.getByText('Enter a valid email address.')).toBeInTheDocument()
    expect(screen.getByText('Password must be at least 8 characters.')).toBeInTheDocument()
    expect(onRegister).not.toHaveBeenCalled()
  })

  it('rejects a password confirmation that does not match', () => {
    const onRegister = vi.fn()
    render(<RegistrationForm onRegister={onRegister} />)

    fill('Name', 'Ada Lovelace')
    fill('Email', 'ada@acme.test')
    fill('Password', 'correct1horse')
    fill('Confirm password', 'other1pass')
    submit()

    expect(screen.getByText('Passwords do not match.')).toBeInTheDocument()
    expect(onRegister).not.toHaveBeenCalled()
  })

  it('calls onRegister with the normalized name and email when valid', () => {
    const onRegister = vi.fn()
    render(<RegistrationForm onRegister={onRegister} />)

    fill('Name', '  Ada Lovelace  ')
    fill('Email', '  ADA@ACME.TEST  ')
    fill('Password', 'correct1horse')
    fill('Confirm password', 'correct1horse')
    submit()

    expect(onRegister).toHaveBeenCalledOnce()
    expect(onRegister).toHaveBeenCalledWith({
      name: 'Ada Lovelace',
      email: 'ada@acme.test',
    })
  })
})
