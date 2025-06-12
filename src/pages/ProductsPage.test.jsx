import { render, screen } from '@testing-library/react';
import ProductsPage from './ProductsPage';
import React from 'react';

// Mock child components
vi.mock('../components/product/Header', () => ({
  default: () => <div data-testid="header">Header Component</div>,
}));

vi.mock('../components/product/FiltersSidebar', () => ({
  default: () => <div data-testid="filters-sidebar">Filters Sidebar</div>,
}));

vi.mock('../components/product/ProductGrid', () => ({
  default: () => <div data-testid="product-grid">Product Grid</div>,
}));

vi.mock('../components/product/SortDropdown', () => ({
  default: () => <div data-testid="sort-dropdown">Sort Dropdown</div>,
}));

describe('ProductsPage', () => {
  it('renders all child components correctly', () => {
    render(<ProductsPage />);

    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('filters-sidebar')).toBeInTheDocument();
    expect(screen.getByTestId('sort-dropdown')).toBeInTheDocument();
    expect(screen.getByTestId('product-grid')).toBeInTheDocument();
  });
});
