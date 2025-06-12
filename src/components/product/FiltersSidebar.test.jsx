import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import FiltersSidebar from './FiltersSidebar';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import * as productsSlice from '../../redux/slices/productsSlice';
import * as categoriesSlice from '../../redux/slices/categoriesSlice';

// Create mock store
const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('FiltersSidebar', () => {
  let store;
  let dispatchSpy;

  beforeEach(() => {
    store = mockStore({
      products: {
        filters: {
          category: [],
          minRating: null,
        },
        page: 1
      },
      categories: {
        items: ['Electronics', 'Books', 'Clothing'],
        status: 'succeeded',
      },
    });

    dispatchSpy = vi.spyOn(store, 'dispatch');
  });

  const renderComponent = () => {
    return render(
      <Provider store={store}>
        <FiltersSidebar />
      </Provider>
    );
  };

  it('renders all filter sections', () => {
    renderComponent();

    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByText('Categories')).toBeInTheDocument();
    expect(screen.getByText('Price Range')).toBeInTheDocument();
    expect(screen.getByText('Customer Rating')).toBeInTheDocument();
  });

  it('renders categories from store', () => {
    renderComponent();

    expect(screen.getByLabelText('Electronics')).toBeInTheDocument();
    expect(screen.getByLabelText('Books')).toBeInTheDocument();
    expect(screen.getByLabelText('Clothing')).toBeInTheDocument();
  });

  it('dispatches actions when category is selected', async () => {
    renderComponent();

    const checkbox = screen.getAllByRole('checkbox')[0];
    fireEvent.click(checkbox);

    await waitFor(() => {
      expect(dispatchSpy).toHaveBeenCalled();
    });
  });

  it('dispatches actions when price is applied', async () => {
    renderComponent();

    fireEvent.change(screen.getByPlaceholderText('Min'), { target: { value: '100' } });
    fireEvent.change(screen.getByPlaceholderText('Max'), { target: { value: '500' } });
    fireEvent.click(screen.getByText('Apply'));

    await waitFor(() => {
      expect(dispatchSpy).toHaveBeenCalled();
    });
  });

  it('dispatches actions when rating is selected', async () => {
    renderComponent();

    const radio = screen.getAllByRole('radio')[0];
    fireEvent.click(radio);

    await waitFor(() => {
      expect(dispatchSpy).toHaveBeenCalled();
    });
  });

  it('dispatches clearFilters on reset', async () => {
    renderComponent();

    fireEvent.click(screen.getByText('Clear filters'));

    await waitFor(() => {
      expect(dispatchSpy).toHaveBeenCalledWith(productsSlice.clearFilters());
    });
  });

  it('shows loader when category is loading', () => {
    store = mockStore({
      products: {
        filters: {
          category: [],
          minRating: null,
        },
        page: 1
      },
      categories: {
        items: [],
        status: 'loading',
      },
    });

    render(
      <Provider store={store}>
        <FiltersSidebar />
      </Provider>
    );

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });
});
