import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders headrer', () => {
  render(<App />);
  const linkElement = screen.getByText(/FREE SHIPPING ON ALL HERMAN MILLER FEB 25-28./i);
  expect(linkElement).toBeInTheDocument();
});
