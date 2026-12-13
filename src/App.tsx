import { useState, type ChangeEvent, type FormEvent, useEffect } from 'react';
import SearchForm from './SearchForm';
import type { Units, SubmittedSearch, WeatherData } from './types';
import { fetchWeather } from './api/fetchWeather';
import { CityNotFoundError } from './classes';

export function App() {
  const [search, setSearch] = useState('');
  const [submittedCity, setSubmittedCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [submittedSearch, setSubmittedSearch] = useState<SubmittedSearch | null>(null);

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) {
      setSubmittedSearch(null);
      setSubmittedCity('');
      return;
    }

    setSubmittedSearch({ city: trimmedSearch, units });

    setSubmittedCity(trimmedSearch);
  };

  useEffect(() => {
    if (!submittedSearch) {
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();

    setIsLoading(true);
    setError(null);

    fetchWeather(submittedSearch.city, submittedSearch.units, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setWeather(data);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;

        if (error instanceof CityNotFoundError) {
          setError('City not found. Check the name.');
        } else {
          setError('Unable to load the weather. Please try again.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [submittedSearch]);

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
