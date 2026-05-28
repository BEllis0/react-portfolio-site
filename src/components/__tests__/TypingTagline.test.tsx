import React from 'react';
import { render, screen, act } from '@testing-library/react';
import TypingTagline from '../TypingTagline';

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test('renders prompt character', () => {
  render(<TypingTagline />);
  expect(screen.getByText('>')).toBeInTheDocument();
});

test('types out first tagline over time', () => {
  render(<TypingTagline />);

  // Advance enough for several characters to type
  act(() => {
    jest.advanceTimersByTime(500);
  });

  // Should have typed some characters from the first tagline
  const text = screen.getByText(/const|Architecting|From/i, { exact: false });
  expect(text).toBeInTheDocument();
});
