import type { ApiResult, Character } from '../../types/types';

export async function getCharacter(id: number): Promise<ApiResult<Character>> {
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);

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
