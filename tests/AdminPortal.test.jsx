import { render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import AdminPortal from '../src/pages/AdminPortal'

describe('AdminPortal Component', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  test('renders admin portal heading', () => {
    fetch.mockResolvedValueOnce({
      json: async () => [],
    })

    render(<AdminPortal onLogout={() => {}} />)
    expect(screen.getByText('Admin Portal')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Log out/i })).toBeInTheDocument()
  })

  test('fetches products on mount', async () => {
    const mockProducts = [
      {
        id: 1,
        name: 'Test Product',
        description: 'Test description',
        image: 'https://example.com/image.jpg',
        price: 99.99,
        category: 'Electronics',
        brand: 'TestBrand',
      },
    ]

    fetch.mockResolvedValueOnce({
      json: async () => mockProducts,
    })

    render(<AdminPortal onLogout={() => {}} />)

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/products')
      expect(screen.getByText('Test Product')).toBeInTheDocument()
    })
  })
})
