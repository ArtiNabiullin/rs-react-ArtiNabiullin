import { useEffect, useState } from 'react';
import { fetchWeatherByCoords } from './api/fetchWeatherByCoords';
import { getWeatherDescription } from './api/fetchForecastByCoords';
import type { LocationLifecyclePatch } from './hooks/useSavedLocations';
import type { SavedLocation } from './types/types';

interface SavedLocationItemProps {
  location: SavedLocation;
  onUpdate: (id: string, patch: LocationLifecyclePatch) => void;
  onRemove: (id: string) => void;
}

function formatTemperature(tempC: number, units: SavedLocation['units']): string {
  if (units === 'imperial') {
    const tempF = Math.round((tempC * 9) / 5 + 32);
    return `${tempF} °F`;
  }
  return `${Math.round(tempC)} °C`;
}

export function SavedLocationItem({ location, onUpdate, onRemove }: SavedLocationItemProps) {
  const [refetchCount, setRefetchCount] = useState(0);

  const { id, name, latitude, longitude, units, weather, status, error } = location;

  useEffect(() => {
    if (refetchCount === 0) {
      return;
    }

    const controller = new AbortController();
    onUpdate(id, { status: 'loading' });

    fetchWeatherByCoords(name, latitude, longitude, units, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          onUpdate(id, { status: 'success', data });
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted || (err instanceof Error && err.name === 'AbortError')) {
          return;
        }
        const message = err instanceof Error ? err.message : 'Failed to refresh weather';
        onUpdate(id, { status: 'error', error: message });
      });

    return () => {
      controller.abort();
    };
  }, [refetchCount, id, name, latitude, longitude, units, onUpdate]);

  const handleRefreshClick = () => {
    setRefetchCount((prev) => prev + 1);
  };

  return (
    <li>
      <div>
        <strong>{name}</strong>
        {weather ? (
          <>
            {' — '}
            <span>{formatTemperature(weather.tempC, units)}</span>,{' '}
            <span>{getWeatherDescription(weather.code)}</span>{' '}
            <small>(updated: {new Date(weather.fetchedAt).toLocaleTimeString()})</small>
          </>
        ) : (
          <span> — No weather data yet</span>
        )}
      </div>

      {status === 'loading' && <p>Refreshing...</p>}
      {status === 'error' && error && <p role="alert">{error}</p>}

      <div>
        <button type="button" onClick={handleRefreshClick} disabled={status === 'loading'}>
          Refresh
        </button>
        <button type="button" onClick={() => onRemove(id)}>
          Remove
        </button>
      </div>
    </li>
  );
}
