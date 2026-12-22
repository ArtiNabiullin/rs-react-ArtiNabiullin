import { useEffect, useState } from 'react';
import type { Character } from '../types/types';
import { getCharacter } from '../api/getCharacter/getCharacter';

export function useCharacter(id: number) {
  const [character, setCharacter] = useState<Character>();
  const [isLoadingCharacter, setIsLoadingCharacter] = useState<boolean>(true);
  const [errorCharacter, setErrorCharacter] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setIsLoadingCharacter(true);
      setErrorCharacter(null);

      try {
        const dataResult = await getCharacter(id);

        if (dataResult.ok) {
          setCharacter(dataResult.data);
        } else {
          setCharacter(undefined);
          setErrorCharacter(dataResult.error);
        }
      } catch (err) {
        setCharacter(undefined);
        setErrorCharacter(err instanceof Error ? err.message : 'Network error occurred');
      } finally {
        setIsLoadingCharacter(false);
      }
    }

    fetchData();
  }, [id]);

  return { character, isLoadingCharacter, errorCharacter };
}
