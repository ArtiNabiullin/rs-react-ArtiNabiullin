export type Units = 'metric' | 'imperial';

export type SubmittedSearch = {
  city: string;
  units: Units;
};

type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  units: Units;
  latitude: number;
  longitude: number;
  code: number;
}

export interface WeatherDisplayProps {
  weather: WeatherData | null;
  isLoading: boolean;
  errorPromise: string | null;
  onSave: (weather: WeatherData) => void;
}
