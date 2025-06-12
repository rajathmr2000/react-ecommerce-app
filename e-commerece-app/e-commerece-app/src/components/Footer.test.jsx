import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Header from './Header';
import * as ContentContext from '../context/ContentContext';

describe('Header component', () => {
  it('renders footer title from context', () => {
    // Mock the useContent hook
    vi.spyOn(ContentContext, 'useContent').mockReturnValue({
      footer: { title: 'Test Footer Title' }
    });

    render(<Header />);

    // Check if the footer title is rendered
    expect(screen.getByText('Test Footer Title')).toBeInTheDocument();
  });
});
