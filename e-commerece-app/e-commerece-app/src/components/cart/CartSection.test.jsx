import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import CartSection from './CartSection';


vi.mock('./CartItem', () => ({
  default: ({ item, onRemove }) => (
    <div data-testid="cart-item">
      {item.name}
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </div>
  )
}));


vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn()
  }
});

describe('CartSection', () => {
  const mockNavigate = vi.fn();
  const cartItems = [
    { id: 1, name: 'Item A' },
    { id: 2, name: 'Item B' }
  ];
  const mockRemove = vi.fn();

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
  });

  it('renders cart items', () => {
    render(<CartSection cartItems={cartItems} onRemove={mockRemove} />, { wrapper: MemoryRouter });

    expect(screen.getByText('Your cart')).toBeInTheDocument();
    expect(screen.getAllByTestId('cart-item')).toHaveLength(cartItems.length);
  });

  it('calls onRemove when remove button clicked', () => {
    render(<CartSection cartItems={cartItems} onRemove={mockRemove} />, { wrapper: MemoryRouter });

    fireEvent.click(screen.getAllByText('Remove')[0]);

    expect(mockRemove).toHaveBeenCalledWith(1);
  });

  it('navigates to home on "Continue Shopping" click', () => {
    render(<CartSection cartItems={cartItems} onRemove={mockRemove} />, { wrapper: MemoryRouter });

    fireEvent.click(screen.getByText('Continue Shopping'));

    expect(mockNavigate).toHaveBeenCalledWith('/', {
      replace: true,
      state: { message: 'Welcome back!' }
    });
  });
});
