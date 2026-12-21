import { useCharacter } from '../hooks/useCharacter';

export function CharacterPanel({ id }: { id: number }) {
  const { character, isLoadingCharacter, errorCharacter } = useCharacter(id);

  if (isLoadingCharacter) {
    return <p>Loading character...</p>;
  }

  if (errorCharacter) {
    return (
      <div>
        <p>{errorCharacter}</p>
      </div>
    );
  }

  if (!character) {
    return <p>Character not found.</p>;
  }

  return (
    <article>
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>{character.species}</p>
      <p>{character.status}</p>
    </article>
  );
}
