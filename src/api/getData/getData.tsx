import type { ApiResult, CharactersResponse } from '../../types/types';

export async function getData(
  page: number,
  search: string,
): Promise<ApiResult<CharactersResponse>> {
  const params = new URLSearchParams();
  params.set('page', String(page));

  if (search.trim()) {
    params.set('name', search.trim());
  }
  const response = await fetch(`https://rickandmortyapi.com/api/character/?${params.toString()}`);

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: 'Request failed',
    };
  }

  const payload = await response.json();

  return {
    ok: true,
    data: payload,
  };
}
