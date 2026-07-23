import { render, screen } from '@testing-library/react';
import App from './App';

test('renders main value proposition', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /ne ratez plus votre bus tango/i });
  expect(heading).toBeInTheDocument();
});
