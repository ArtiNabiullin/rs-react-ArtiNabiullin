import { useCallback } from 'react';
import type { SavedLocation, WeatherData } from '../types/types';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEY = 'weather-dashboard:saved-locations';

export type LocationLifecyclePatch =
  | { status: 'loading' }
  | { status: 'success'; data: WeatherData }
  | { status: 'error'; error: string };

function isValidSavedLocation(item: unknown): item is SavedLocation {
  if (typeof item !== 'object' || item === null) {
    return false;
  }
  const candidate = item as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.latitude === 'number' &&
    typeof candidate.longitude === 'number' &&
    (candidate.units === 'metric' || candidate.units === 'imperial') &&
    typeof candidate.status === 'string'
  );
}

function normalizeSavedLocations(raw: unknown): SavedLocation[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw.filter(isValidSavedLocation).map((item) => ({
    ...item,
    status: item.status === 'loading' ? 'idle' : item.status,
  }));
}

function toCelsius(temperature: number, units: WeatherData['units']): number {
  if (units === 'imperial') {
    return Number((((temperature - 32) * 5) / 9).toFixed(1));
  }
  return temperature;
}

function mapWeatherToCache(data: WeatherData, fetchedAt: number) {
  return {
    tempC: toCelsius(data.temperature, data.units),
    code: data.code,
    fetchedAt,
  };
}

function createLocationId(latitude: number, longitude: number): string {
  return `${latitude}:${longitude}`;
}

export function useSavedLocations() {
  const [locations, setLocations] = useLocalStorage<SavedLocation[]>(
    STORAGE_KEY,
    [],
    normalizeSavedLocations,
  );

  const addOrUpdateLocation = useCallback(
    (data: WeatherData) => {
      const id = createLocationId(data.latitude, data.longitude);
      const cachedWeather = mapWeatherToCache(data, Date.now());

      setLocations((prev) => {
        const exists = prev.some(
          (item) => item.latitude === data.latitude && item.longitude === data.longitude,
        );

        if (exists) {
          return prev.map((item) =>
            item.latitude === data.latitude && item.longitude === data.longitude
              ? {
                  ...item,
                  name: data.city,
                  units: data.units,
                  weather: cachedWeather,
                  status: 'success',
                  error: undefined,
                }
              : item,
          );
        }

        const newLocation: SavedLocation = {
          id,
          name: data.city,
          latitude: data.latitude,
          longitude: data.longitude,
          units: data.units,
          weather: cachedWeather,
          status: 'success',
        };

        return [...prev, newLocation];
      });
    },
    [setLocations],
  );

  const updateLocation = useCallback(
    (id: string, patch: LocationLifecyclePatch) => {
      const cachedWeather =
        patch.status === 'success' ? mapWeatherToCache(patch.data, Date.now()) : undefined;

      setLocations((prev) =>
        prev.map((item) => {
          if (item.id !== id) {
            return item;
          }

          if (patch.status === 'loading') {
            return {
              ...item,
              status: 'loading',
              error: undefined,
            };
          }

          if (patch.status === 'success' && cachedWeather) {
            return {
              ...item,
              units: patch.data.units,
              weather: cachedWeather,
              status: 'success',
              error: undefined,
            };
          }

          if (patch.status === 'error') {
            return {
              ...item,
              status: 'error',
              error: patch.error,
            };
          }

          return item;
        }),
      );
    },
    [setLocations],
  );

  const removeLocation = useCallback(
    (id: string) => {
      setLocations((prev) => prev.filter((item) => item.id !== id));
    },
    [setLocations],
  );

  return {
    locations,
    addOrUpdateLocation,
    updateLocation,
    removeLocation,
  };
}
