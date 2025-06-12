import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ShippingForm from './ShippingForm';
import { useNavigate } from 'react-router-dom';

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe('ShippingForm', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    useNavigate.mockReturnValue(mockNavigate);
  });

  const fillForm = () => {
    fireEvent.change(screen.getByPlaceholderText('First Name'), { target: { value: 'John' } });
    fireEvent.change(screen.getByPlaceholderText('Last Name'), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByPlaceholderText('Address'), { target: { value: '123 Main St' } });
    fireEvent.change(screen.getByPlaceholderText('Apartment, suite, etc (optional)'), { target: { value: 'Apt 4B' } });
    fireEvent.change(screen.getByPlaceholderText('City'), { target: { value: 'New York' } });
    fireEvent.change(screen.getByPlaceholderText('State'), { target: { value: 'NY' } });
    fireEvent.change(screen.getByPlaceholderText('Zipcode'), { target: { value: '10001' } });
    fireEvent.change(screen.getByPlaceholderText('Optional'), { target: { value: 'Some optional text' } });
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'India' } });
    fireEvent.click(screen.getByLabelText('Save contact information'));
  };

  it('renders all fields', () => {
    render(<ShippingForm onSubmit={() => {}} />);

    expect(screen.getByPlaceholderText('First Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Last Name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Address')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Apartment, suite, etc (optional)')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('City')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('State')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Zipcode')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Optional')).toBeInTheDocument();
    expect(screen.getByText('Save contact information')).toBeInTheDocument();
  });

  it('handles form submission correctly', () => {
    const mockSubmit = vi.fn();
    render(<ShippingForm onSubmit={mockSubmit} />);

    fillForm();
    fireEvent.click(screen.getByText('Continue to shipping'));

    expect(mockSubmit).toHaveBeenCalledWith({
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Main St',
      apartment: 'Apt 4B',
      city: 'New York',
      country: 'India',
      state: 'NY',
      zip: '10001',
      optional: 'Some optional text',
      saveContact: true
    });

    expect(mockNavigate).toHaveBeenCalledWith('/payment');
  });

  it('pre-fills form correctly when info prop is passed', () => {
    const info = {
      firstName: 'Alice',
      lastName: 'Smith',
      address: '456 Park Ave',
      apartment: 'Floor 10',
      city: 'Los Angeles',
      country: 'US',
      state: 'CA',
      zip: '90001',
      optional: 'Leave at door',
      saveContact: false,
    };

    render(<ShippingForm onSubmit={() => {}} info={info} />);

    expect(screen.getByPlaceholderText('First Name').value).toBe('Alice');
    expect(screen.getByPlaceholderText('City').value).toBe('Los Angeles');
    expect(screen.getByRole('combobox').value).toBe('US');
  });
});
