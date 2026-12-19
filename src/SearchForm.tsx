import { useState, type SubmitEvent } from 'react';
import type { SearchFormProps } from './types/types';

export function SearchForm({ initialSearch, onSearch }: SearchFormProps) {
  const [draft, setDraft] = useState(initialSearch);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(draft.trim());
  }
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Character search
        <input value={draft} onChange={(event) => setDraft(event.target.value)} />
      </label>
      <button type="submit">Search</button>
    </form>
  );
}
