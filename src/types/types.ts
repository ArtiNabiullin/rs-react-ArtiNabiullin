export type Units = 'metric' | 'imperial';

export type SubmittedSearch = {
  city: string;
  units: Units;
};

export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  units: Units;
  latitude: number;
  longitude: number;
}

export interface WeatherDisplayProps {
  weather: WeatherData | null;
  isLoading: boolean;
  errorPromise: string | null;
}
