import React from 'react';
import { render, screen } from '@testing-library/react';
import About from '../About';

test('renders section heading', () => {
  render(<About />);
  expect(screen.getByText(/about me/i)).toBeInTheDocument();
});

test('renders title', () => {
  render(<About />);
  const matches = screen.getAllByText(/Senior Software Engineer/);
  expect(matches.length).toBeGreaterThanOrEqual(1);
});

test('renders headshot image', () => {
  render(<About />);
  const img = screen.getByAltText('Brandon Ellis');
  expect(img).toBeInTheDocument();
  expect(img).toHaveAttribute('src', expect.stringContaining('26017635'));
});

test('renders certifications', () => {
  render(<About />);
  expect(screen.getByText(/AWS Certified Developer Associate/)).toBeInTheDocument();
  expect(screen.getByText(/AWS Certified Cloud Practitioner/)).toBeInTheDocument();
});

test('renders experience timeline', () => {
  render(<About />);
  expect(screen.getByText('// EXPERIENCE')).toBeInTheDocument();
  expect(screen.getAllByText('Symetra Financial').length).toBeGreaterThanOrEqual(1);
});

test('renders social links', () => {
  render(<About />);
  const githubLink = screen.getByTitle('GitHub');
  expect(githubLink).toHaveAttribute('href', 'https://github.com/BEllis0');
});
