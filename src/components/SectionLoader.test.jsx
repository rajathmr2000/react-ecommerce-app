import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import SectionLoader from './SectionLoader';

describe('SectionLoader', () => {
  it('renders loader spinner', () => {
    render(<SectionLoader />);

    // The spinner div exists with correct width & height class
    const spinner = screen.getByRole('status', { hidden: true });

    // fallback approach since no ARIA role set, directly query via className
    const spinnerByClass = document.querySelector('.w-12.h-12.border-4.border-blue-500.border-t-transparent.rounded-full.animate-spin');
    expect(spinnerByClass).toBeInTheDocument();
  });

  it('renders wrapper correctly', () => {
    render(<SectionLoader />);

    const wrapper = document.querySelector('.flex.items-center.justify-center');
    expect(wrapper).toBeInTheDocument();
  });
});
