import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router';
import { CharacterDetailRoute } from './CharacterDetailRoute';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CharacterDetailRoute ID validation', () => {
  it('shows a not-found message for an invalid character ID', () => {
    render(
      <MemoryRouter initialEntries={['/characters/invalid']}>
        <Routes>
          <Route path="/characters/:id" element={<CharacterDetailRoute />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByText('Character is not found')).toBeInTheDocument();
  });

  it('renders details for a valid character ID', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 7,
          name: 'Rick Sanchez',
          status: 'Alive',
          species: 'Human',
          image: 'https://example.com/rick.png',
        }),
        { status: 200 },
      ),
    );

    render(
      <MemoryRouter initialEntries={['/characters/7']}>
        <Routes>
          <Route path="/characters/:id" element={<CharacterDetailRoute />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
  });
});

describe('CharacterDetailRoute request errors', () => {
  it('shows an error when the character request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 404 }));

    render(
      <MemoryRouter initialEntries={['/characters/404']}>
        <Routes>
          <Route path="/characters/:id" element={<CharacterDetailRoute />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed');
  });

  it('shows a network error when the character request is rejected', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network unavailable'));

    render(
      <MemoryRouter initialEntries={['/characters/7']}>
        <Routes>
          <Route path="/characters/:id" element={<CharacterDetailRoute />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');
  });
});
