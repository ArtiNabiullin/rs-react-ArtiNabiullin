import type { WeatherDisplayProps } from './types/types';

export function WeatherDisplay({ weather, isLoading, errorPromise, onSave }: WeatherDisplayProps) {
  return (
    <>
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
          <button type="button" onClick={() => onSave(weather)}>
            Save
          </button>
        </section>
      )}
    </>
  );
}
