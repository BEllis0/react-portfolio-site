import React from 'react';
import { render, screen } from '@testing-library/react';
import Contact from '../Contact';

test('renders section heading', () => {
  render(<Contact />);
  expect(screen.getByText(/get in touch/i)).toBeInTheDocument();
});

test('renders email link', () => {
  render(<Contact />);
  const emailLink = screen.getByText('brandonellis.email@gmail.com').closest('a');
  expect(emailLink).toHaveAttribute('href', expect.stringContaining('mailto:'));
});

test('renders social links', () => {
  render(<Contact />);
  expect(screen.getByTitle('GitHub')).toBeInTheDocument();
  expect(screen.getByTitle('LinkedIn')).toBeInTheDocument();
});

test('renders copyright footer', () => {
  render(<Contact />);
  const year = new Date().getFullYear().toString();
  expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
});
