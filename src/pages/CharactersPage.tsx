import { useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { useEffect } from 'react';
import { SearchForm } from '../SearchForm';

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') ?? '1');
  const search = searchParams.get('search') ?? '';

  const { characters, isLoading, error } = useCharacters(page, search);

  useEffect(() => {
    if (!searchParams.has('page')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', '1');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  function handleSearch(value: string) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('search', value);
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  }

  return (
    <>
      <SearchForm initialSearch={search} onSearch={handleSearch} />
      {isLoading ? (
        <p>Loading characters...</p>
      ) : error ? (
        <p role="alert">Failed to load characters: {error}</p>
      ) : (
        <ul>
          {characters.map((character) => (
            <li key={character.id}>
              <img src={character.image} alt={character.name} />
              <h2>{character.name}</h2>
              <p>{character.species}</p>
              <p>{character.status}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
