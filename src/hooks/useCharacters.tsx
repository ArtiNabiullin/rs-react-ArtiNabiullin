import { useEffect, useState } from 'react';
import type { Character, Info, RequestError } from '../types/types';
import { getData } from '../api/getData/getData';

export function useCharacters(page: number, search: string) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<RequestError | null>(null);
  const [retryCount, setRetryCount] = useState<number>(0);

  function retry() {
    setRetryCount((prev) => prev + 1);
  }

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      setError(null);
      try {
        const dataResult = await getData(page, search);
        if (dataResult.ok) {
          setCharacters(dataResult.data.results);
          setInfo(dataResult.data.info);
        } else {
          setError({
            status: dataResult.status,
            message: dataResult.error ?? 'Failed to load data',
          });
        }
      } catch (err) {
        setError({
          message: err instanceof Error ? err.message : 'Network error occurred',
          status: null,
        });
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [page, search, retryCount]);
  return { characters, info, isLoading, error, retry };
}
