import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import LoadMoreButton from './LoadMoreButton';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import * as productsSlice from '../../redux/slices/productsSlice';

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('LoadMoreButton', () => {
  let store;
  let dispatchSpy;

  beforeEach(() => {
    store = mockStore({
      products: {
        filters: {
          page: 1,
        }
      }
    });

    dispatchSpy = vi.spyOn(store, 'dispatch');
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <LoadMoreButton />
      </Provider>
    );
  };

  it('renders the button', () => {
    renderComponent();
    expect(screen.getByText(/Load more products/i)).toBeInTheDocument();
  });

  it('dispatches setPage and fetchProducts on button click', () => {
    renderComponent();

    const button = screen.getByText(/Load more products/i);
    fireEvent.click(button);

    // Since you're dispatching 3 actions inside onLoadMoreClick, test all
    expect(dispatchSpy).toHaveBeenCalledTimes(3);
  });
});
