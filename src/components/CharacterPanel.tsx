import { Link, useLocation } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export function CharacterPanel({ id }: { id: number }) {
  const { character, isLoadingCharacter, errorCharacter } = useCharacter(id);
  const location = useLocation();

  return (
    <aside>
      <Link to={`/characters${location.search}`}>Close</Link>

      {isLoadingCharacter ? (
        <p>Loading character...</p>
      ) : errorCharacter ? (
        <p role="alert">{errorCharacter}</p>
      ) : !character ? (
        <p>Character not found.</p>
      ) : (
        <article>
          <img src={character.image} alt={character.name} />
          <h2>{character.name}</h2>
          <p>{character.species}</p>
          <p>{character.status}</p>
        </article>
      )}
    </aside>
  );
}
