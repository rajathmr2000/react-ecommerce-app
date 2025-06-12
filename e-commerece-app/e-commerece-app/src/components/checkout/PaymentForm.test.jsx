import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PaymentForm from './PaymentForm';

describe('PaymentForm', () => {
  const fillForm = () => {
    fireEvent.change(screen.getByPlaceholderText('Cardholder Name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByPlaceholderText('Card Number'), { target: { value: '4111111111111111' } });
    fireEvent.change(screen.getByPlaceholderText('CVC'), { target: { value: '123' } });
    fireEvent.change(screen.getByRole('combobox', { name: /month/i }), { target: { value: '05' } });
    fireEvent.change(screen.getByRole('combobox', { name: /year/i }), { target: { value: '2026' } });
  };

  it('renders all fields', () => {
    render(<PaymentForm />);

    expect(screen.getByPlaceholderText('Cardholder Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Card Number')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('CVC')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /month/i })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /year/i })).toBeInTheDocument();
    expect(screen.getByText('Pay with card')).toBeInTheDocument();
  });

  it('updates form fields on user input', () => {
    render(<PaymentForm />);

    const nameInput = screen.getByPlaceholderText('Cardholder Name');
    fireEvent.change(nameInput, { target: { value: 'Jane Smith' } });

    expect(nameInput.value).toBe('Jane Smith');
  });

  it('calls onSubmit with correct data on submit', () => {
    const mockSubmit = vi.fn();
    render(<PaymentForm onSubmit={mockSubmit} />);

    fillForm();

    fireEvent.click(screen.getByText('Pay with card'));

    expect(mockSubmit).toHaveBeenCalledWith({
      cardholderName: 'John Doe',
      cardNumber: '4111111111111111',
      expiryMonth: '05',
      expiryYear: '2026',
      cvc: '123'
    });
  });

  it('pre-fills form when info prop is provided', () => {
    const initialInfo = {
      cardholderName: 'Alice',
      cardNumber: '5555555555554444',
      expiryMonth: '04',
      expiryYear: '2025',
      cvc: '456'
    };

    render(<PaymentForm info={initialInfo} />);

    expect(screen.getByPlaceholderText('Cardholder Name').value).toBe('Alice');
    expect(screen.getByPlaceholderText('Card Number').value).toBe('5555555555554444');
    expect(screen.getByRole('combobox', { name: /month/i }).value).toBe('04');
    expect(screen.getByRole('combobox', { name: /year/i }).value).toBe('2025');
    expect(screen.getByPlaceholderText('CVC').value).toBe('456');
  });
});
