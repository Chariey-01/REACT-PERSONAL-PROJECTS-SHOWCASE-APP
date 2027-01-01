import { render, screen } from '@testing-library/react'
import SearchBar from '../src/components/SearchBar'

describe('SearchBar Component', () => {
  test('renders search controls', () => {
    render(<SearchBar products={[]} onFilter={() => {}} />)

    expect(screen.getByRole('heading', { name: /Shop Products/i })).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Search products/i)).toBeInTheDocument()
  })
})
