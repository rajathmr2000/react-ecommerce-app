import { render, screen } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContect';
import auth from '../auth/auth.json';

// Create a test component to consume the context
const TestComponent = () => {
  const authData = useAuth();
  return (
    <div>
      <div data-testid="username">{authData.userName}</div>
    </div>
  );
};

describe('AuthContext', () => {
  it('provides auth data via useAuth hook', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Verify the values from auth.json
    expect(screen.getByTestId('username')).toHaveTextContent(auth.userName);
  });
});
