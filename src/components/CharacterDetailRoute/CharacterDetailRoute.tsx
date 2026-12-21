import { useParams } from 'react-router';
import { CharacterPanel } from '../CharacterPanel/CharacterPanel';

export function CharacterDetailRoute() {
  const { id } = useParams();
  const characterId = Number(id);

  if (!id || !Number.isInteger(characterId) || characterId < 1) {
    return <p>Character is not found</p>;
  }

  return <CharacterPanel id={characterId} />;
}
