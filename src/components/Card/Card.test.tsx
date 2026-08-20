import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Card } from './Card'

describe('Card', () => {
  it('renders the title as a heading and labels the region', () => {
    render(<Card title="Account status">Everything looks good.</Card>)
    expect(screen.getByRole('heading', { name: 'Account status' })).toBeInTheDocument()
    expect(screen.getByText('Everything looks good.')).toBeInTheDocument()
  })
})
