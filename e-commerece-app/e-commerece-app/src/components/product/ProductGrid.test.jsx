import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProductGrid from './ProductGrid';
import * as reactRedux from 'react-redux';
import React from 'react';

// Mock child components to isolate ProductGrid tests
vi.mock('./ProductCard', () => ({
  default: ({ name }) => <div data-testid="product-card">{name}</div>,
}));

vi.mock('./LoadMoreButton', () => ({
  default: () => <div data-testid="load-more-button">Load More</div>,
}));

vi.mock('../SectionLoader', () => ({
  default: () => <div data-testid="section-loader">Loading...</div>,
}));

describe('ProductGrid', () => {
  let dispatchMock;
  let useSelectorMock;

  beforeEach(() => {
    dispatchMock = vi.fn();
    useSelectorMock = vi.spyOn(reactRedux, 'useSelector');
    vi.spyOn(reactRedux, 'useDispatch').mockReturnValue(dispatchMock);
  });

  it('renders loading state', () => {
    useSelectorMock.mockReturnValue({
      items: { products: [] },
      status: 'loading',
    });

    render(<ProductGrid />);
    expect(screen.getByTestId('section-loader')).toBeInTheDocument();
  });

  it('renders error state', () => {
    useSelectorMock.mockReturnValue({
      items: { products: [] },
      status: 'failed',
    });

    render(<ProductGrid />);
    expect(screen.getByText('Failed to load products.')).toBeInTheDocument();
  });

  it('renders empty state', () => {
    useSelectorMock.mockReturnValue({
      items: { products: [] },
      status: 'succeeded',
    });

    render(<ProductGrid />);
    expect(screen.getByText('No results found')).toBeInTheDocument();
  });

  it('renders product list correctly', () => {
    const mockProducts = [
      { id: 1, title: 'Product 1', price: 10, image: 'img1.jpg' },
      { id: 2, title: 'Product 2', price: 20, image: 'img2.jpg' },
    ];

    useSelectorMock.mockReturnValue({
      items: { products: mockProducts },
      status: 'succeeded',
    });

    render(<ProductGrid />);
    const productCards = screen.getAllByTestId('product-card');
    expect(productCards).toHaveLength(2);
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    expect(screen.getByTestId('load-more-button')).toBeInTheDocument();
  });
});
