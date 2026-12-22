import { Link, Outlet, useSearchParams } from 'react-router';
import { useCharacters } from '../../hooks/useCharacters';
import { useEffect } from 'react';
import { SearchForm } from '../../components/SearchForm/SearchForm';
import './CharactersPage.css';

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
    <section className="characters-page">
      <SearchForm initialSearch={search} onSearch={handleSearch} />

      {isLoading ? (
        <p className="characters-page__status">Loading characters...</p>
      ) : error ? (
        <div className="characters-page__error" role="alert">
          <p>{error.message}</p>
          {error.status === 429 && (
            <button
              className="characters-page__button"
              type="button"
              onClick={retry}
              disabled={isLoading}
            >
              Retry
            </button>
          )}
        </div>
      ) : (
        <>
          <ul className="characters-grid">
            {characters.map((character) => (
              <li className="characters-grid__item" key={character.id}>
                <Link
                  className="character-card"
                  to={`/characters/${character.id}${searchParams.toString() ? `?${searchParams.toString()}` : ''}`}
                >
                  <img
                    className="character-card__image"
                    src={character.image}
                    alt={character.name}
                  />
                  <div className="character-card__content">
                    <h2>{character.name}</h2>
                    <p>{character.species}</p>
                    <p>{character.status}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="characters-pagination" aria-label="Character pagination">
            <button
              className="characters-page__button"
              type="button"
              disabled={isLoading || page <= 1}
              onClick={() => handlePageChange(page - 1)}
            >
              Previous
            </button>
            <button
              className="characters-page__button"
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
    </section>
  );
}
