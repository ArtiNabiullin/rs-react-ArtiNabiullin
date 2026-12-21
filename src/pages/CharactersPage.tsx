import { Link, Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../hooks/useCharacters';
import { useEffect } from 'react';
import { SearchForm } from '../SearchForm';

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') ?? '1');
  const search = searchParams.get('search') ?? '';

  const { characters, isLoading, error, info, retry } = useCharacters(page, search);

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

  function handlePageChange(nextPage: number) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(nextPage));
    setSearchParams(nextParams);
  }

  return (
    <>
      <SearchForm initialSearch={search} onSearch={handleSearch} />

      {isLoading ? (
        <p>Loading characters...</p>
      ) : error ? (
        <div>
          <p>{error.message}</p>
          {error.status === 429 && (
            <button type="button" onClick={retry} disabled={isLoading}>
              Retry
            </button>
          )}
        </div>
      ) : (
        <>
          <ul>
            {characters.map((character) => (
              <li key={character.id}>
                <Link
                  to={`/characters/${character.id}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`}
                >
                  <img src={character.image} alt={character.name} />
                  <h2>{character.name}</h2>
                  <p>{character.species}</p>
                  <p>{character.status}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div>
            <button
              type="button"
              disabled={isLoading || page <= 1}
              onClick={() => handlePageChange(page - 1)}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={isLoading || !info || page >= info.pages}
              onClick={() => handlePageChange(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
      <Outlet />
    </>
  );
}
