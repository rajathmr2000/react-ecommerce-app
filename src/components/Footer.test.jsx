import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Footer from './Footer';
import React from 'react';

// Mock useContent hook
vi.mock('../context/ContentContext', () => ({
  useContent: () => ({
    footer: { title: 'Mock Footer Title' }
  })
}));

describe('Header component', () => {
  it('renders the footer title from context', () => {
    render(<Footer />);
    expect(screen.getByText('Mock Footer Title')).toBeInTheDocument();
  });

  it('renders with correct styles', () => {
    render(<Footer />);
    const footerText = screen.getByText('Mock Footer Title');
    expect(footerText).toHaveClass('text-white');
    expect(footerText).toHaveClass('uppercase');
  });
});
