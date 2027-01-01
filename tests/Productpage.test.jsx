import { render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import ProductPage from '../src/components/ProductPage'

describe('ProductPage Component', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  test('loads and renders products from the API', async () => {
    fetch.mockResolvedValueOnce({
      json: async () => [
        {
          id: 1,
          name: 'Demo Headphones',
          description: 'Wireless headphones',
          image: 'https://example.com/headphones.jpg',
          price: 79.99,
          category: 'Electronics',
          brand: 'AuRevia',
        },
      ],
    })

    render(<ProductPage />)

    await waitFor(() => {
      expect(screen.getByText('Demo Headphones')).toBeInTheDocument()
    })
    expect(fetch).toHaveBeenCalledWith('http://localhost:3001/products')
  })
})
