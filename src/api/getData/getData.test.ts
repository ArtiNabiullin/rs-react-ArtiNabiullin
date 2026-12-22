import { afterEach, describe, expect, it, vi } from 'vitest';
import { getData } from './getData';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('getData', () => {
  it('requests a page with a trimmed search and returns the payload', async () => {
    const payload = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [],
    };
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(payload), { status: 200 }));

    const result = await getData(2, '  Rick  ');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/?page=2&name=Rick',
    );
    expect(result).toEqual({ ok: true, data: payload });
  });

  it('returns an error result for an unsuccessful response', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 503 }));

    const result = await getData(1, '   ');

    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.com/api/character/?page=1');
    expect(result).toEqual({ ok: false, status: 503, error: 'Request failed' });
  });
});
