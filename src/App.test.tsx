import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the CourseAdvisor heading', () => {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));

    render(<App />);

    expect(screen.getByRole('heading', { name: /courseadvisor/i })).toBeInTheDocument();

    vi.unstubAllGlobals();
  });
});