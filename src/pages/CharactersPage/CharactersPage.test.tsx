import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../App';

function createCharactersResponse(): Response {
  return new Response(
    JSON.stringify({
      info: { count: 1, pages: 42, next: null, prev: null },
      results: [
        {
          id: 1,
          name: 'Rick Sanchez',
          status: 'Alive',
          species: 'Human',
          image: 'https://example.com/rick.png',
        },
      ],
    }),
    { status: 200 },
  );
}

afterEach(() => {
  vi.restoreAllMocks();
});

beforeEach(() => {
  vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
    Promise.resolve(createCharactersResponse()),
  );
});

describe('CharactersPage', () => {
  it('submits a search and resets the URL page to 1', async () => {
    const fetchMock = vi.mocked(globalThis.fetch);
    const user = userEvent.setup();

    window.history.replaceState({}, '', '/characters?page=3&search=Rick');
    render(<App />);

    const searchInput = await screen.findByRole('textbox', { name: /character search/iu });
    await user.clear(searchInput);
    await user.type(searchInput, 'Morty');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    await screen.findByRole('heading', { name: 'Rick Sanchez' });

    expect(new URLSearchParams(window.location.search).get('page')).toBe('1');
    expect(new URLSearchParams(window.location.search).get('search')).toBe('Morty');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[1][0])).toContain('page=1&name=Morty');
  });

  it('shows a rate-limit error and retries the request', async () => {
    const fetchMock = vi.mocked(globalThis.fetch);
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 429 }));
    const user = userEvent.setup();

    window.history.replaceState({}, '', '/characters?page=1');
    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Request failed');
    await user.click(screen.getByRole('button', { name: /retry/iu }));

    expect(await screen.findByRole('heading', { name: 'Rick Sanchez' })).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('shows a network error when the catalog request fails', async () => {
    vi.mocked(globalThis.fetch).mockRejectedValueOnce(new Error('Network unavailable'));
    window.history.replaceState({}, '', '/characters?page=1');

    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');
  });
});
