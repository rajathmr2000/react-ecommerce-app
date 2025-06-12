import { render, screen } from '@testing-library/react';
import MainLayout from './MainLayout';
import React from 'react';

// Mock child components
vi.mock('../components/Header', () => ({
  default: () => <div data-testid="header">Header</div>,
}));

vi.mock('../components/Navbar', () => ({
  default: () => <div data-testid="navbar">Navbar</div>,
}));

vi.mock('../components/Footer', () => ({
  default: () => <div data-testid="footer">Footer</div>,
}));

vi.mock('../components/RelatedSection/RelatedSection', () => ({
  default: () => <div data-testid="related-section">Related Section</div>,
}));

describe('MainLayout', () => {
  it('renders all static layout components and children', () => {
    render(
      <MainLayout>
        <div data-testid="child-content">Main Content</div>
      </MainLayout>
    );

    // Assert static components
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('navbar')).toBeInTheDocument();
    expect(screen.getByTestId('related-section')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();

    // Assert children are rendered
    expect(screen.getByTestId('child-content')).toBeInTheDocument();
  });
});
