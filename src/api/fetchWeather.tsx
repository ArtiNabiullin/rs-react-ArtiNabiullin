export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
}

export async function fetchWeather(city: string, units: string): Promise<WeatherData> {
  // временная заглушка
  return {
    city,
    temperature: 20,
    description: 'sunny',
  };
}
