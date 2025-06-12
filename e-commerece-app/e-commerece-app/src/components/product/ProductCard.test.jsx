import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductCard from './ProductCard';
import { BrowserRouter } from 'react-router-dom';

// Mock useNavigate
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('ProductCard', () => {
  const mockProps = {
    id: 1,
    name: 'Test Product',
    price: 99.99,
    picture: 'https://example.com/product.jpg',
  };

  it('renders product info', () => {
    render(
      <BrowserRouter>
        <ProductCard {...mockProps} />
      </BrowserRouter>
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByAltText('product-image')).toHaveAttribute('src', mockProps.picture);
  });

  it('navigates on click', () => {
    const navigate = vi.fn();
    vi.mocked(useNavigate).mockReturnValue(navigate);  // override navigate mock

    render(
      <BrowserRouter>
        <ProductCard {...mockProps} />
      </BrowserRouter>
    );

    const card = screen.getByText('Test Product').closest('div');
    fireEvent.click(card);

    expect(navigate).toHaveBeenCalledWith(`/product/${mockProps.id}`);
  });
});
