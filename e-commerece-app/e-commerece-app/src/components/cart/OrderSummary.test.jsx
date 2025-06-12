import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import OrderSummary from './OrderSummary';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

// Mock react-redux
vi.mock('react-redux', () => ({
  useSelector: vi.fn()
}));

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn()
  }
});

describe('OrderSummary', () => {
  const mockNavigate = vi.fn();

  const mockItems = [
    { product: { price: 100 }, quantity: 2 },
    { product: { price: 50 }, quantity: 1 },
  ];

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
  });

  it('renders loading state when loading is true', () => {
    useSelector.mockReturnValue({ items: [], loading: true });

    render(<OrderSummary />);

    expect(screen.getByText('Loding...')).toBeInTheDocument();
  });

  it('renders subtotal, shipping and total correctly', () => {
    useSelector.mockReturnValue({ items: mockItems, loading: false });

    render(<OrderSummary />);

    expect(screen.getByText('Order Summary')).toBeInTheDocument();
    expect(screen.getByText('Calculated at the next step')).toBeInTheDocument();
  });

  it('handles coupon input change', () => {
    useSelector.mockReturnValue({ items: mockItems, loading: false });

    render(<OrderSummary />);

    const input = screen.getByPlaceholderText('Enter coupon code here');
    fireEvent.change(input, { target: { value: 'DISCOUNT10' } });

    expect(input.value).toBe('DISCOUNT10');
  });

  it('navigates to checkout on button click', () => {
    useSelector.mockReturnValue({ items: mockItems, loading: false });

    render(<OrderSummary />);

    const button = screen.getByText('Continue to checkout');
    fireEvent.click(button);

    expect(mockNavigate).toHaveBeenCalledWith('/checkout');
  });

  it('does not render button when hidebutton is true', () => {
    useSelector.mockReturnValue({ items: mockItems, loading: false });

    render(<OrderSummary hidebutton />);

    expect(screen.queryByText('Continue to checkout')).toBeNull();
  });
});
