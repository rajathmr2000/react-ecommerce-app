import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Header from './Header';
import * as ContentContext from '../context/ContentContext';

describe('Header component', () => {
  it('renders header title and support button from context', () => {
    // Mock useContent hook
    vi.spyOn(ContentContext, 'useContent').mockReturnValue({
      header: {
        title: 'Test Header Title',
        supportButton: 'Contact Support'
      }
    });

    render(<Header />);

    // Check title rendering
    expect(screen.getByText('Test Header Title')).toBeInTheDocument();

    // Check support button rendering
    expect(screen.getByText('Contact Support')).toBeInTheDocument();
  });
});
