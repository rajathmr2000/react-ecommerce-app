import { render, screen } from '@testing-library/react';
import { describe, it, vi, beforeEach } from 'vitest';
import RelatedSection from './RelatedSection';
import * as ContentContext from '../../context/ContentContext';

// Mock data
const mockRelatedContent = [
  {
    title: 'Company',
    links: [
      { text: 'About Us', url: '/about' },
      { text: 'Careers', url: '/careers' }
    ]
  },
  {
    title: 'Support',
    links: [
      { text: 'Contact', url: '/contact' },
      { text: 'FAQ', url: '/faq' }
    ]
  }
];

describe('RelatedSection', () => {

  beforeEach(() => {
    // Mock the useContent hook
    vi.spyOn(ContentContext, 'useContent').mockReturnValue({
      relatedContent: mockRelatedContent
    });
  });

  it('renders all related columns from context', () => {
    render(<RelatedSection />);

    // Check column titles
    mockRelatedContent.forEach(column => {
      expect(screen.getByText(column.title)).toBeInTheDocument();

      column.links.forEach(link => {
        const linkElement = screen.getByText(link.text);
        expect(linkElement).toBeInTheDocument();
        expect(linkElement.closest('a')).toHaveAttribute('href', link.url);
      });
    });
  });

  it('renders correctly with no related content', () => {
    vi.spyOn(ContentContext, 'useContent').mockReturnValue({
      relatedContent: []
    });

    render(<RelatedSection />);

    // Nothing should throw, but no columns should be rendered
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

});
