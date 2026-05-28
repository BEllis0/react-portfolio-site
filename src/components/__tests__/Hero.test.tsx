import React from 'react';
import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

test('renders name and title', () => {
  render(<Hero />);
  expect(screen.getByText('Brandon Ellis')).toBeInTheDocument();
  expect(screen.getByText('Senior Software Engineer')).toBeInTheDocument();
});

test('renders resume and contact links', () => {
  render(<Hero />);
  const resumeLink = screen.getByText('Resume').closest('a');
  expect(resumeLink).toHaveAttribute('href', expect.stringContaining('Brandon_Ellis_Resume'));
  expect(screen.getByText('Contact').closest('a')).toHaveAttribute('href', '#contact');
});

test('renders canvas element for background animation', () => {
  const { container } = render(<Hero />);
  expect(container.querySelector('canvas')).toBeInTheDocument();
});
