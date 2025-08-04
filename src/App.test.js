import { render, screen } from '@testing-library/react';
import App from './App';

test('renders app title', async () => {
  render(<App />);
  const title = await screen.findByText(/Posts/i);
  expect(title).toBeInTheDocument();
});
