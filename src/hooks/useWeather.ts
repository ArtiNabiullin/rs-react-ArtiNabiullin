import { useState, useEffect } from 'react';
import type { SubmittedSearch, WeatherData } from '../types/types';
import { fetchWeather } from '../api/fetchWeather';
import { CityNotFoundError } from '../types/classes';

export function useWeather(submittedSearch: SubmittedSearch | null) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [errorPromise, setErrorPromise] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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

  return { weather, errorPromise, isLoading, setIsLoading, setErrorPromise };
}
