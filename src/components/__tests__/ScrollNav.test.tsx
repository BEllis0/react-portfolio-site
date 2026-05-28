import React from 'react';
import { render, screen } from '@testing-library/react';
import ScrollNav from '../ScrollNav';

test('renders navigation buttons for all sections', () => {
  render(<ScrollNav />);
  expect(screen.getByLabelText('Navigate to Home')).toBeInTheDocument();
  expect(screen.getByLabelText('Navigate to About')).toBeInTheDocument();
  expect(screen.getByLabelText('Navigate to Projects')).toBeInTheDocument();
  expect(screen.getByLabelText('Navigate to Contact')).toBeInTheDocument();
});

test('renders correct number of nav dots', () => {
  const { container } = render(<ScrollNav />);
  const buttons = container.querySelectorAll('button');
  expect(buttons.length).toBe(4);
});
