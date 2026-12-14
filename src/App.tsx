import { useState, type ChangeEvent, type FormEvent } from 'react';
import SearchForm from './SearchForm';
import { WeatherDisplay } from './WeatherDisplay';
import { useWeather } from './hooks/useWeather';
import type { Units, SubmittedSearch } from './types/types';

export function App() {
  const [search, setSearch] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [submittedSearch, setSubmittedSearch] = useState<SubmittedSearch | null>(null);

  const { weather, errorPromise, isLoading, setIsLoading, setErrorPromise } =
    useWeather(submittedSearch);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      setSubmittedSearch(null);
      setIsLoading(false);
      setErrorPromise(null);
      return;
    }

    setSubmittedSearch({ city: trimmedSearch, units });
    setIsLoading(true);
    setErrorPromise(null);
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
      <WeatherDisplay weather={weather} isLoading={isLoading} errorPromise={errorPromise} />
    </main>
  );
}
