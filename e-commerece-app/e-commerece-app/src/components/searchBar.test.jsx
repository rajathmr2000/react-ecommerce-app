import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import SearchBar from './searchBar';
import { useContent } from '../context/ContentContext';

// mock ContentContext
vi.mock('../context/ContentContext');

describe('SearchBar', () => {

  it('renders correctly with placeholder text', () => {
    // provide mock return value for context
    useContent.mockReturnValue({
      navBar: {
        searchText: 'Search products...'
      }
    });

    render(<SearchBar />);

    // check if input placeholder is rendered correctly
    const input = screen.getByPlaceholderText('Search products...');
    expect(input).toBeInTheDocument();

    // check if search icon exists
    const icon = screen.getByRole('img', { hidden: true });
    expect(icon).toBeInTheDocument();
  });

  it('renders correctly with different placeholder', () => {
    useContent.mockReturnValue({
      navBar: {
        searchText: 'Type something...'
      }
    });

    render(<SearchBar />);

    const input = screen.getByPlaceholderText('Type something...');
    expect(input).toBeInTheDocument();
  });
});
