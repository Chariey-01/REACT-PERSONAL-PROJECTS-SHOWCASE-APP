import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import ProductPage from '../src/components/ProductPage'

describe('ProductPage Admin Features', () => {
  const mockProduct = {
    id: 1,
    name: 'Test Product',
    description: 'Test description',
    image: 'https://example.com/image.jpg',
    price: 99.99,
    category: 'Electronics',
    brand: 'TestBrand',
  }

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
    vi.stubGlobal('confirm', vi.fn(() => true))
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  test('renders product card in admin mode', () => {
    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    )

    expect(screen.getByText('Test Product')).toBeInTheDocument()
    expect(screen.getByText(/Electronics/)).toBeInTheDocument()
    expect(screen.getByText(/TestBrand/)).toBeInTheDocument()
  })

  test('displays Edit and Delete buttons in admin mode', () => {
    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    )

    expect(screen.getByRole('button', { name: /Edit/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Delete/i })).toBeInTheDocument()
  })

  test('calls onEdit when Edit button is clicked', () => {
    const mockOnEdit = vi.fn()

    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={mockOnEdit}
        onDelete={() => {}}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /Edit/i }))
    expect(mockOnEdit).toHaveBeenCalledWith(mockProduct)
  })

  test('does not show Add to Cart button in admin mode', () => {
    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    )

    expect(screen.queryByRole('button', { name: /Add to Cart/i })).not.toBeInTheDocument()
  })

  test('confirms before deleting product', () => {
    fetch.mockResolvedValueOnce({ ok: true })

    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }))

    expect(confirm).toHaveBeenCalledWith(
      'Are you sure you want to delete "Test Product"?'
    )
  })

  test('sends DELETE request when confirmed', async () => {
    fetch.mockResolvedValueOnce({ ok: true })

    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }))

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledWith(
        `http://localhost:3001/products/${mockProduct.id}`,
        expect.objectContaining({
          method: 'DELETE',
        })
      )
    })
  })

  test('calls onDelete callback after successful deletion', async () => {
    const mockOnDelete = vi.fn()
    fetch.mockResolvedValueOnce({ ok: true })

    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={mockOnDelete}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }))

    await waitFor(() => {
      expect(mockOnDelete).toHaveBeenCalledWith(mockProduct.id)
    })
  })

  test('does not delete when user cancels confirmation', () => {
    confirm.mockReturnValue(false)

    render(
      <ProductPage
        product={mockProduct}
        isAdmin={true}
        onEdit={() => {}}
        onDelete={() => {}}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }))

    expect(fetch).not.toHaveBeenCalled()
  })
})
