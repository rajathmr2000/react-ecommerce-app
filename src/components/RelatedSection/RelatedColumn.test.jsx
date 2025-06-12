import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RelatedColumn from './RelatedColumn';

describe('RelatedColumn', () => {
  const sampleProps = {
    title: 'Useful Links',
    links: [
      { text: 'Home', url: '/' },
      { text: 'Products', url: '/products' },
      { text: 'Contact', url: '/contact' }
    ]
  };

  it('renders the column title', () => {
    render(<RelatedColumn {...sampleProps} />);
    expect(screen.getByText('Useful Links')).toBeInTheDocument();
  });

  it('renders all the links correctly', () => {
    render(<RelatedColumn {...sampleProps} />);
    
    sampleProps.links.forEach(link => {
      const linkElement = screen.getByText(link.text);
      expect(linkElement).toBeInTheDocument();
      expect(linkElement.closest('a')).toHaveAttribute('href', link.url);
    });
  });

  it('renders empty when no links provided', () => {
    render(<RelatedColumn title="Empty" links={[]} />);
    expect(screen.getByText('Empty')).toBeInTheDocument();
  });
});
