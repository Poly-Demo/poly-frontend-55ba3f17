import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  it('renders the provided title in the heading and copyright', () => {
    render(<Footer title="Custom Store" />);

    expect(screen.getByRole('heading', { name: 'Custom Store' })).toBeTruthy();
    expect(
      screen.getByText(/© 2026 Custom Store\. All rights reserved\./)
    ).toBeTruthy();
  });
});
