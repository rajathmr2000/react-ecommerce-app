import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoaderOverlay from './LoaderOverlay';

describe('LoaderOverlay', () => {

  it('renders the loader overlay', () => {
    render(<LoaderOverlay />);

    // Find the spinner div by role or test id (since it's purely visual, we target via class)
    const spinner = screen.getByRole('presentation', { hidden: true }) 
      || document.querySelector('.animate-spin'); // fallback approach

    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass('animate-spin');
    expect(spinner).toHaveClass('border-blue-500');
  });

  it('renders with full overlay structure', () => {
    render(<LoaderOverlay />);
    const overlay = document.querySelector('.fixed');
    expect(overlay).toBeInTheDocument();
    expect(overlay).toHaveClass('backdrop-blur-sm');
  });

});
