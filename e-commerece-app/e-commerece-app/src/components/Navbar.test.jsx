import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from './Navbar';
import { useContent } from '../context/ContentContext';
import { useAuth } from '../context/authContect';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import { BrowserRouter } from 'react-router-dom';

// Mocks
vi.mock('../context/ContentContext');
vi.mock('../context/authContect');
vi.mock('./searchBar', () => () => <div data-testid="search-bar" />);

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe('Navbar component', () => {
  let store;

  beforeEach(() => {
    useContent.mockReturnValue({
      navBar: {
        websiteButton: 'MyShop',
        myOrdersButton: 'My Orders',
        LoginButton: 'Login',
      }
    });

    useAuth.mockReturnValue({
      userId: 'user123',
      userName: 'JohnDoe',
    });

    store = mockStore({
      cart: {
        items: [{ id: 1 }, { id: 2 }]
      }
    });
  });

  const renderComponent = () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Navbar />
        </BrowserRouter>
      </Provider>
    );
  };

  it('renders correctly', () => {
    renderComponent();
    expect(screen.getByText('MyShop')).toBeInTheDocument();
    expect(screen.getByText('My Orders')).toBeInTheDocument();
    expect(screen.getByTestId('search-bar')).toBeInTheDocument();
    expect(screen.getByText('JohnDoe')).toBeInTheDocument();
  });

  it('displays correct cart item count', () => {
    renderComponent();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('toggles mobile menu correctly', () => {
    renderComponent();
    const mobileButton = screen.getByRole('button', { name: 'Open main menu' });
    fireEvent.click(mobileButton);

    expect(screen.getByText('My Orders')).toBeInTheDocument();
  });

  it('renders login button when userName not present', () => {
    useAuth.mockReturnValueOnce({
      userId: 'user123',
      userName: null,
    });

    renderComponent();

    expect(screen.getByText('Login')).toBeInTheDocument();
  });
});
