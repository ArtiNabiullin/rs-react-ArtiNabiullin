import { useState, type ChangeEvent, type FormEvent, useEffect } from 'react';
import SearchForm from './SearchForm';
import type { Units, SubmittedSearch, WeatherData } from './types';
import { fetchWeather } from './api/fetchWeather';
import { CityNotFoundError } from './classes';

export function App() {
  const [search, setSearch] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const [submittedSearch, setSubmittedSearch] = useState<SubmittedSearch | null>(null);

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [errorPromise, setErrorPromise] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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

  useEffect(() => {
    if (!submittedSearch) {
      return;
    }

    const controller = new AbortController();

    fetchWeather(submittedSearch.city, submittedSearch.units, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setWeather(data);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;

        if (error instanceof CityNotFoundError) {
          setErrorPromise('City not found. Check the name.');
        } else {
          setErrorPromise('Unable to load the weather. Please try again.');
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
      {isLoading && <output>Loading weather...</output>}
      {errorPromise && <p role="alert">{errorPromise}</p>}
      {weather && (isLoading || errorPromise) && <p>Data from the previous search are shown</p>}
      {weather && (
        <section aria-label="Current weather">
          <div>City: {weather.city}</div>
          <div>
            Temperature: {weather.temperature} {weather.units === 'imperial' ? '°F' : '°C'}
          </div>
          <div>Description: {weather.description}</div>
        </section>
      )}
    </main>
  );
}
