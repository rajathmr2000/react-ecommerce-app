import { render, screen, cleanup } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ProductGrid from './ProductGrid';
import * as reactRedux from 'react-redux';
import React from 'react';

vi.mock('./ProductCard', () => ({
  default: ({ name }) => <div data-testid="product-card">{name}</div>,
}));

vi.mock('./LoadMoreButton', () => ({
  default: () => <div data-testid="load-more-button">Load More</div>,
}));

vi.mock('../SectionLoader', () => ({
  default: () => <div data-testid="section-loader">Loading...</div>,
}));

vi.mock('../../redux/slices/productsSlice', () => ({
  fetchProducts: vi.fn(() => ({ type: 'fetchProducts' })),
  setPage: vi.fn(() => ({ type: 'setPage' })),
}));

describe('ProductGrid', () => {
  let dispatchMock;

  beforeEach(() => {
    dispatchMock = vi.fn();
    vi.spyOn(reactRedux, 'useDispatch').mockReturnValue(dispatchMock);
  });

  afterEach(() => {
    vi.resetAllMocks();
    cleanup();
  });

  it('renders loading state', () => {
    vi.spyOn(reactRedux, 'useSelector').mockReturnValue({
      items: { products: [] },
      status: 'loading',
    });

    render(<ProductGrid />);
    expect(screen.getByTestId('section-loader')).toBeInTheDocument();
  });

  it('renders error state', () => {
    vi.spyOn(reactRedux, 'useSelector').mockReturnValue({
      items: { products: [] },
      status: 'failed',
    });

    render(<ProductGrid />);
    expect(screen.getByText('Failed to load products.')).toBeInTheDocument();
  });

  it('renders empty state', () => {
    vi.spyOn(reactRedux, 'useSelector').mockReturnValue({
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

    vi.spyOn(reactRedux, 'useSelector').mockReturnValue({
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
