import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { CharacterPanel } from './components/CharacterPanel/CharacterPanel';
import { App } from './App';

beforeEach(() => {
  vi.spyOn(global, 'fetch').mockResolvedValue({
    ok: true,
    json: () =>
      Promise.resolve({
        info: {
          pages: 42,
          next: 'https://rickandmortyapi.com',
          prev: null,
        },
        results: [
          {
            id: 1,
            name: 'Rick Sanchez',
            species: 'Human',
            status: 'Alive',
            image: 'https://example.com/rick.png',
          },
        ],
      }),
  } as Response);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('App navigation', () => {
  it('renders navigation and the About page', async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /about/iu }));

    expect(await screen.findByRole('heading', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /react$/iu })).toHaveAttribute(
      'href',
      'https://rs.school/ru/courses/reactjs',
    );
  });
});

describe('App routing', () => {
  it('displays a 404 page for an unknown URL', async () => {
    window.history.replaceState({}, '', '/unknown-route');
    render(<App />);

    expect(await screen.findByText(/page not found/iu)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return to catalog/iu })).toBeInTheDocument();
  });

  it('opens a character detail panel', async () => {
    vi.spyOn(global, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: () =>
        Promise.resolve({
          id: 1,
          name: 'Rick Sanchez',
          species: 'Human',
          status: 'Alive',
          image: 'https://example.com/rick.png',
        }),
    } as Response);

    render(
      <MemoryRouter>
        <CharacterPanel id={1} />
      </MemoryRouter>,
    );
    expect(await screen.findByText(/Rick Sanchez/iu)).toBeInTheDocument();
  });
});

describe('App pagination', () => {
  it('updates the URL when the next page is selected', async () => {
    window.history.replaceState({}, '', '/characters/?page=1');
    const user = userEvent.setup();

    render(<App />);

    const nextButton = await screen.findByRole('button', { name: /next/iu });

    await waitFor(() => {
      expect(nextButton).toBeEnabled();
    });

    await user.click(nextButton);

    await waitFor(() => {
      expect(new URLSearchParams(window.location.search).get('page')).toBe('2');
    });
  });
});
