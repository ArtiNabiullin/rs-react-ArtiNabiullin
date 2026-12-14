import type { Units, WeatherData } from '../types/types';
import { CityNotFoundError } from '../types/classes';
import { fetchForecastByCoords } from './fetchForecastByCoords';

export async function fetchWeather(
  city: string,
  units: Units,
  signal: AbortSignal,
): Promise<WeatherData> {
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en`,
    { signal },
  );

  if (!geoResponse.ok) {
    throw new Error(`Geocoding error: ${geoResponse.status}`);
  }

  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new CityNotFoundError(city);
  }

  const { latitude, longitude, name } = geoData.results[0];
  const forecast = await fetchForecastByCoords(latitude, longitude, units, signal);

  return {
    city: name,
    ...forecast,
    units,
    latitude,
    longitude,
  };
}
