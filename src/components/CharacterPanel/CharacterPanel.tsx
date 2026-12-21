import { Link, useLocation } from 'react-router';
import { useCharacter } from '../../hooks/useCharacter';
import './CharacterPanel.css';

export function CharacterPanel({ id }: { id: number }) {
  const { character, isLoadingCharacter, errorCharacter } = useCharacter(id);
  const location = useLocation();

  return (
    <div className="character-panel-overlay">
      <aside className="character-panel" aria-label={character?.name ?? 'Character details'}>
        <Link className="character-panel__close" to={`/characters${location.search}`}>
          Close
        </Link>

        {isLoadingCharacter ? (
          <p className="character-panel__status">Loading character...</p>
        ) : errorCharacter ? (
          <p className="character-panel__status" role="alert">
            {errorCharacter}
          </p>
        ) : !character ? (
          <p className="character-panel__status">Character not found.</p>
        ) : (
          <article className="character-panel__content">
            <img className="character-panel__image" src={character.image} alt={character.name} />
            <h2>{character.name}</h2>
            <p>Species: {character.species}</p>
            <p>Status: {character.status}</p>
          </article>
        )}
      </aside>
    </div>
  );
}
