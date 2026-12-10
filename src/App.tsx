import { useState, type ChangeEvent, type FormEvent } from 'react';
import SearchForm from './SearchForm';
import type { Units } from './types';

export function App() {
  const [search, setSearch] = useState('');
  const [submittedCity, setSubmittedCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      setSubmittedCity('');
      return;
    }

    setSubmittedCity(trimmedSearch);
  };

  const handleUnitsChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;

    if (value === 'metric' || value === 'imperial') {
      setUnits(value);
    }
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchForm
        search={search}
        units={units}
        onSearchChange={setSearch}
        onUnitsChange={handleUnitsChange}
        onSubmit={handleSubmit}
      />
      {submittedCity && <div className="result">You have selected the city: {submittedCity}</div>}
    </main>
  );
}
