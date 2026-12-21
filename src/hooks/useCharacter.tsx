import { useEffect, useState } from 'react';
import type { Character } from '../types/types';
import { getCharacter } from '../api/getCharacter';

export function useCharacter(id: number) {
  const [character, setCharacter] = useState<Character>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      setError(null);

      try {
        const dataResult = await getCharacter(id);

        if (dataResult.ok) {
          setCharacter(dataResult.data);
        } else {
          setCharacter(undefined);
          setError(dataResult.error);
        }
      } catch (err) {
        setCharacter(undefined);
        setError(err instanceof Error ? err.message : 'Network error occurred');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [id]);

  return { character, isLoading, error };
}
