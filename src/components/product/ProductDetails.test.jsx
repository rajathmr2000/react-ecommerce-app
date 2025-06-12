import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ProductDetails from './ProductDetails';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import * as reactRedux from 'react-redux';
import * as reactRouterDom from 'react-router-dom';
import * as authContext from '../../context/AuthContect';

// Setup redux mock store
const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('ProductDetails', () => {
  let store;
  let dispatchMock = vi.fn();
  let navigateMock = vi.fn();
  let confirmMock;

  const mockProduct = {
    id: 1,
    title: 'Test Product',
    price: 100,
    description: 'Test Description',
    category: 'Test Category',
  };

  beforeEach(() => {
    store = mockStore({});
    vi.spyOn(reactRedux, 'useDispatch').mockReturnValue(dispatchMock);
    vi.spyOn(reactRouterDom, 'useNavigate').mockReturnValue(navigateMock);
    vi.spyOn(authContext, 'useAuth').mockReturnValue({ userId: 123 });

    // mock confirm
    confirmMock = vi.spyOn(window, 'confirm');
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <ProductDetails product={mockProduct} />
      </Provider>
    );
  };

  it('renders product information', () => {
    renderComponent();

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText(/Free standard shipping/i)).toBeInTheDocument();
  });

  it('handles add to cart and confirms navigation to cart', () => {
    renderComponent();

    confirmMock.mockReturnValue(true); // simulate user clicked OK

    const addToCartButton = screen.getByText(/Add to Cart/i);
    fireEvent.click(addToCartButton);

    expect(dispatchMock).toHaveBeenCalledWith({
      payload: { userId: 123, productId: 1, quantity: 1 },
      type: 'cart/addToCart',
    });

    expect(navigateMock).toHaveBeenCalledWith("/cart");
  });

  it('handles add to cart and cancels navigation', () => {
    renderComponent();

    confirmMock.mockReturnValue(false); // simulate user clicked Cancel

    const addToCartButton = screen.getByText(/Add to Cart/i);
    fireEvent.click(addToCartButton);

    expect(dispatchMock).toHaveBeenCalled();
    expect(navigateMock).toHaveBeenCalledWith('/', { replace: true, state: {} });
  });

  it('increments and decrements quantity correctly', () => {
    renderComponent();

    const increaseButton = screen.getByText('+');
    const decreaseButton = screen.getByText('-');
    const quantitySpan = () => screen.getByText(/^\d+$/);

    // Increase quantity
    fireEvent.click(increaseButton);
    expect(quantitySpan().textContent).toBe('2');

    // Decrease quantity
    fireEvent.click(decreaseButton);
    expect(quantitySpan().textContent).toBe('1');
  });
});
