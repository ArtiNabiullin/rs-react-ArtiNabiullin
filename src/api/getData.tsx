import type { CharactersResponse } from '../types/types';

export async function getData(page: number, search: string): Promise<CharactersResponse> {
  const params = new URLSearchParams();
  params.set('page', String(page));

  if (search.trim()) {
    params.set('name', search.trim());
  }
  const response = await fetch(`https://rickandmortyapi.com/api/character/?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Request failed');
  }

  const payload = await response.json();

  return payload;
}
