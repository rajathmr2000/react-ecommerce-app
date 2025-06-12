import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import OrderInformation from './OrderInformation';

vi.mock('../AccordionItem', () => ({
  default: ({ title, children }) => (
    <div data-testid="accordion-item">
      <div>{title}</div>
      <div>{children}</div>
    </div>
  )
}));

describe('OrderInformation', () => {
  it('renders heading and accordion items', () => {
    render(<OrderInformation />);

    // Heading
    expect(screen.getByText('Order Information')).toBeInTheDocument();

    // 3 AccordionItems
    const accordions = screen.getAllByTestId('accordion-item');
    expect(accordions).toHaveLength(3);

    // Titles
    expect(screen.getAllByText('Shipping Options')).toHaveLength(2);
    expect(screen.getByText('Return Policy')).toBeInTheDocument();
  });
});
