import type { ChangeEvent, FormEvent } from 'react';
import type { Units } from './types/types';

interface SearchFormProps {
  search: string;
  units: Units;
  onSearchChange: (value: string) => void;
  onUnitsChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

const SearchForm = ({
  search,
  units,
  onSearchChange,
  onUnitsChange,
  onSubmit,
}: SearchFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="search">Search: </label>
        <input
          type="text"
          id="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="metric">Units: </label>
        <select name="metric" id="metric" value={units} onChange={onUnitsChange}>
          <option value="metric">Metric (°C, m/s)</option>
          <option value="imperial">Imperial (°F, mph/h)</option>
        </select>
      </div>
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchForm;
