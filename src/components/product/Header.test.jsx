import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Header from './Header';

describe('Header component', () => {
  it('renders heading and description', () => {
    render(<Header />);

    // Check heading
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('E-Commerce Shop App');

    // Check paragraph text
    expect(screen.getByText(/Lorem ipsum dolor sit amet/i)).toBeInTheDocument();
  });
});
