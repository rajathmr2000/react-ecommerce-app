import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AccordionItem from './AccordionItem';

describe('AccordionItem', () => {
  const title = 'Sample Title';
  const content = 'This is the accordion content.';

  it('renders title and hides content by default', () => {
    render(<AccordionItem title={title}>{content}</AccordionItem>);

    // Title should be visible
    expect(screen.getByText(title)).toBeInTheDocument();

    // Content should not be in the document initially
    expect(screen.queryByText(content)).not.toBeInTheDocument();
  });

  it('shows content after clicking', () => {
    render(<AccordionItem title={title}>{content}</AccordionItem>);

    const button = screen.getByRole('button', { name: title });

    // Click to open
    fireEvent.click(button);

    // Now content should be visible
    expect(screen.getByText(content)).toBeInTheDocument();
  });

  it('toggles content on multiple clicks', () => {
    render(<AccordionItem title={title}>{content}</AccordionItem>);

    const button = screen.getByRole('button', { name: title });

    // First click: open
    fireEvent.click(button);
    expect(screen.getByText(content)).toBeInTheDocument();

    // Second click: close
    fireEvent.click(button);
    expect(screen.queryByText(content)).not.toBeInTheDocument();
  });
});
