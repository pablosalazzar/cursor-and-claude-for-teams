import { describe, expect, it, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { UserProfile } from './UserProfile'

describe('UserProfile', () => {
  it('renders the name as a heading and labels the article', () => {
    render(<UserProfile name="Ada Lovelace" email="ada@acme.test" />)

    expect(screen.getByRole('heading', { name: 'Ada Lovelace' })).toBeInTheDocument()
    expect(screen.getByRole('article', { name: 'Ada Lovelace' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ada@acme.test' })).toHaveAttribute(
      'href',
      'mailto:ada@acme.test',
    )
  })

  it('renders job title and bio when provided', () => {
    render(
      <UserProfile
        name="Ada Lovelace"
        email="ada@acme.test"
        jobTitle="Mathematician"
        bio="Wrote the first algorithm."
      />,
    )

    expect(screen.getByText('Mathematician')).toBeInTheDocument()
    expect(screen.getByText('Wrote the first algorithm.')).toBeInTheDocument()
  })

  it('calls onEdit when the edit control is pressed', () => {
    const onEdit = vi.fn()
    render(<UserProfile name="Ada Lovelace" email="ada@acme.test" onEdit={onEdit} />)

    fireEvent.click(screen.getByRole('button', { name: 'Edit profile' }))
    expect(onEdit).toHaveBeenCalledOnce()
  })

  it('does not render an edit control when onEdit is omitted', () => {
    render(<UserProfile name="Ada Lovelace" email="ada@acme.test" />)

    expect(screen.queryByRole('button', { name: 'Edit profile' })).not.toBeInTheDocument()
  })
})
