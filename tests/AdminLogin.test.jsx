import { render, screen, fireEvent } from '@testing-library/react'
import { vi } from 'vitest'
import AdminLogin from '../src/components/AdminLogin'

describe('AdminLogin Component', () => {
  test('explains that the gate is demo-only', () => {
    render(<AdminLogin onAuthenticate={() => {}} />)

    expect(screen.getByText(/demo-only client-side check/i)).toBeInTheDocument()
    expect(screen.getByText(/not real security/i)).toBeInTheDocument()
    expect(screen.getByText(/Demo password:/i)).toBeInTheDocument()
  })

  test('authenticates with the public demo password', () => {
    const onAuthenticate = vi.fn()
    render(<AdminLogin onAuthenticate={onAuthenticate} />)

    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'demo' } })
    fireEvent.click(screen.getByRole('button', { name: /Enter Portal/i }))

    expect(onAuthenticate).toHaveBeenCalledTimes(1)
  })

  test('rejects an incorrect password', () => {
    const onAuthenticate = vi.fn()
    render(<AdminLogin onAuthenticate={onAuthenticate} />)

    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'wrong' } })
    fireEvent.click(screen.getByRole('button', { name: /Enter Portal/i }))

    expect(onAuthenticate).not.toHaveBeenCalled()
    expect(screen.getByText(/Incorrect demo password/i)).toBeInTheDocument()
  })
})
