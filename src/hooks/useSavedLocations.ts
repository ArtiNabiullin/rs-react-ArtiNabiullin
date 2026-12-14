import { useCallback, useState } from 'react';
import type { SavedLocation, WeatherData } from '../types/types';

function toCelsius(temperature: number, units: WeatherData['units']): number {
  if (units === 'imperial') {
    return Number((((temperature - 32) * 5) / 9).toFixed(1));
  }
  return temperature;
}

function createLocationId(latitude: number, longitude: number): string {
  return `${latitude}:${longitude}`;
}

export function useSavedLocations() {
  const [locations, setLocations] = useState<SavedLocation[]>([]);

  const addOrUpdateLocation = useCallback((data: WeatherData) => {
    const id = createLocationId(data.latitude, data.longitude);
    const cachedWeather = {
      tempC: toCelsius(data.temperature, data.units),
      code: data.code,
      fetchedAt: Date.now(),
    };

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
  }, []);

  const removeLocation = useCallback((id: string) => {
    setLocations((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    locations,
    addOrUpdateLocation,
    removeLocation,
  };
}
