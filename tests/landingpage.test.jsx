import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import LandingPage from '../src/components/LandingPage'

describe('LandingPage Component', () => {
  beforeEach(() => {
    HTMLCanvasElement.prototype.getContext = () => ({
      clearRect: () => {},
      beginPath: () => {},
      arc: () => {},
      fill: () => {},
      moveTo: () => {},
      lineTo: () => {},
      stroke: () => {},
    })
  })

  test('renders the landing page hero', () => {
    render(
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading', { name: /Welcome To/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Browse Products/i })).toBeInTheDocument()
  })
})
