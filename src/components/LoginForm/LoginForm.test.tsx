import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { DEMO_USER_EMAIL } from '../../auth'
import { LoginForm } from './LoginForm'

function fillAndSubmit(email: string, password: string) {
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: email } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } })
  fireEvent.submit(screen.getByRole('form', { name: 'Sign in' }))
}

describe('LoginForm', () => {
  it('renders email, password, and a sign-in control', () => {
    render(<LoginForm />)

    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('shows field errors and does not authenticate when credentials are empty', () => {
    const onSuccess = vi.fn()
    render(<LoginForm onSuccess={onSuccess} />)

    fireEvent.submit(screen.getByRole('form', { name: 'Sign in' }))

    expect(screen.getByText('Enter an email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter a password.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(onSuccess).not.toHaveBeenCalled()
  })

  it('shows a generic error when authentication fails', () => {
    const onSuccess = vi.fn()
    render(<LoginForm onSuccess={onSuccess} />)

    fillAndSubmit(DEMO_USER_EMAIL, 'wrong-password')

    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email or password.')
    expect(onSuccess).not.toHaveBeenCalled()
  })

  it('calls onSuccess with the authenticated user', () => {
    const onSuccess = vi.fn()
    render(<LoginForm onSuccess={onSuccess} />)

    fillAndSubmit(DEMO_USER_EMAIL, 'correct1horse')

    expect(onSuccess).toHaveBeenCalledOnce()
    expect(onSuccess).toHaveBeenCalledWith({ email: DEMO_USER_EMAIL })
  })
})
