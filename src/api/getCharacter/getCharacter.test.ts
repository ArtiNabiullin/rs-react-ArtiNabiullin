import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCharacter } from './getCharacter';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getCharacter', () => {
  it('returns the requested character', async () => {
    const character = {
      id: 7,
      name: 'Rick Sanchez',
      status: 'Alive',
      species: 'Human',
      image: 'https://example.com/rick.png',
    };
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(character), { status: 200 }));

    const result = await getCharacter(7);

    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/7');
    expect(result).toEqual({ ok: true, data: character });
  });

  it('returns an error result when the character request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 404 }));

    const result = await getCharacter(404);

    expect(result).toEqual({ ok: false, status: 404, error: 'Request failed' });
  });
});
