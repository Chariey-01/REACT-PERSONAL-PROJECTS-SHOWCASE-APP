import { render, screen } from '@testing-library/react'
import { describe, test, expect } from 'vitest'
import '@testing-library/jest-dom'
import FormPage from '../src/components/FormPage'

describe('FormPage Component', () => {
  test('renders the add product form', () => {
    render(<FormPage />)

    expect(screen.getByRole('heading', { name: /Add New Product/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Add Product/i })).toBeInTheDocument()
  })
})
