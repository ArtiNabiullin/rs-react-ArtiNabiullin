import type { Units, WeatherData } from '../types/types';
import { fetchForecastByCoords } from './fetchForecastByCoords';

export async function fetchWeatherByCoords(
  name: string,
  latitude: number,
  longitude: number,
  units: Units,
  signal: AbortSignal,
): Promise<WeatherData> {
  const forecast = await fetchForecastByCoords(latitude, longitude, units, signal);

  return {
    city: name,
    ...forecast,
    units,
    latitude,
    longitude,
  };
}
