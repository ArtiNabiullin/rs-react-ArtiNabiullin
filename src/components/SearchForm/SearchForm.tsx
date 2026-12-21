import { useState, type SubmitEvent } from 'react';
import type { SearchFormProps } from '../../types/types';
import './SearchForm.css';

export function SearchForm({ initialSearch, onSearch }: SearchFormProps) {
  const [draft, setDraft] = useState(initialSearch);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch(draft.trim());
  }
  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label className="search-form__label">
        <span>Character search</span>
        <input
          className="search-form__input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
      </label>
      <button className="search-form__button" type="submit">
        Search
      </button>
    </form>
  );
}
