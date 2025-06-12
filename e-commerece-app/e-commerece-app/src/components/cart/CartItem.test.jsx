import CartItem from "./CartItem";
import { render, screen, fireEvent } from '@testing-library/react';


// Optional: Mock ImageWithFallback (if it's simple enough)
vi.mock('../ImageWithFallback', () => ({
  default: ({ src, alt }) => <img src={src} alt={alt} data-testid="fallback-image" />
}));

describe('CartItem component', () => {
  const mockItem = {
    id: 1,
    quantity: 2,
    product: {
      title: 'Test Product',
      size: 'M',
      price: 99.99,
      image: 'https://example.com/image.jpg',
    },
  };

  const mockOnRemove = vi.fn();

  beforeEach(() => {
    mockOnRemove.mockClear();
  });

  it('renders product details correctly', () => {
    render(<CartItem item={mockItem} onRemove={mockOnRemove} />);

    // Check title
    expect(screen.getByText('Test Product')).toBeInTheDocument();

    // Check size
    expect(screen.getByText(/Size: M/i)).toBeInTheDocument();

    // Check quantity
    expect(screen.getByText(/Quantity: 2/i)).toBeInTheDocument();

    // Check price
    expect(screen.getByText('$99.99')).toBeInTheDocument();

    // Check image rendering
    const image = screen.getByTestId('fallback-image');
    expect(image).toHaveAttribute('src', 'https://picsum.photos/300');
  });

  it('calls onRemove with correct id when Remove button is clicked', () => {
    render(<CartItem item={mockItem} onRemove={mockOnRemove} />);

    const removeButton = screen.getByText(/Remove/i);
    fireEvent.click(removeButton);

    expect(mockOnRemove).toHaveBeenCalledTimes(1);
    expect(mockOnRemove).toHaveBeenCalledWith(1);
  });
});
