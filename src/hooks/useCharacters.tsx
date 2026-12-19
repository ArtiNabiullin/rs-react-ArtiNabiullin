import { useEffect, useState } from 'react';
import type { Character, Info } from '../types/types';
import { getData } from '../api/getData';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getData(page, search);
        setCharacters(data.results);
        setInfo(data.info);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while loading data');
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [page, search]);
  return { characters, info, isLoading, error };
}
