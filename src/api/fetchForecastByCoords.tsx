import type { Units } from '../types/types';

interface ForecastResult {
  temperature: number;
  description: string;
  code: number;
}

export async function fetchForecastByCoords(
  latitude: number,
  longitude: number,
  units: Units,
  signal: AbortSignal,
): Promise<ForecastResult> {
  const temperatureUnit = units === 'imperial' ? 'fahrenheit' : 'celsius';

  const weatherResponse = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${temperatureUnit}`,
    { signal },
  );

  if (!weatherResponse.ok) {
    throw new Error(`Forecast error: ${weatherResponse.status}`);
  }

  const weatherData = await weatherResponse.json();
  const code: number = weatherData.current.weather_code;

  return {
    temperature: weatherData.current.temperature_2m,
    description: getWeatherDescription(code),
    code,
  };
}

export function getWeatherDescription(code: number): string {
  const codes: Record<number, string> = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
  };
  return codes[code] ?? 'Unknown';
}
