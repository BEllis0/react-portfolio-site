import React from 'react';
import { render, screen } from '@testing-library/react';
import Projects from '../Projects';
import { projects } from '../../data/projects';

test('renders section heading', () => {
  render(<Projects />);
  expect(screen.getByText(/projects/i)).toBeInTheDocument();
});

test('renders all project names', () => {
  render(<Projects />);
  projects.forEach((project) => {
    expect(screen.getByText(project.name)).toBeInTheDocument();
  });
});

test('renders github links for each project', () => {
  render(<Projects />);
  const githubLinks = screen.getAllByText('Code');
  expect(githubLinks.length).toBe(projects.length);
});

test('renders featured projects with larger cards', () => {
  const { container } = render(<Projects />);
  const featuredCards = container.querySelectorAll('.md\\:col-span-2');
  const featuredCount = projects.filter((p) => p.featured).length;
  expect(featuredCards.length).toBe(featuredCount);
});
