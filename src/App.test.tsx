import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders without crashing', () => {
  render(<App />);
});

test('renders all main sections', () => {
  render(<App />);
  expect(screen.getAllByText(/Brandon Ellis/i).length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText(/about me/i)).toBeInTheDocument();
  expect(screen.getAllByText(/projects/i).length).toBeGreaterThanOrEqual(1);
  expect(screen.getByText(/get in touch/i)).toBeInTheDocument();
});
