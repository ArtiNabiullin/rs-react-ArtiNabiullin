import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { WeatherData } from '../types/types';
import { useSavedLocations } from './useSavedLocations';

const moscowMetric: WeatherData = {
  city: 'Moscow',
  temperature: 15,
  description: 'Overcast',
  code: 3,
  units: 'metric',
  latitude: 55.7558,
  longitude: 37.6173,
};

const parisMetric: WeatherData = {
  city: 'Paris',
  temperature: 22,
  description: 'Clear sky',
  code: 0,
  units: 'metric',
  latitude: 48.8566,
  longitude: 2.3522,
};

describe('useSavedLocations (in-memory slice)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-14T15:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('starts with an empty list', () => {
    const { result } = renderHook(() => useSavedLocations());
    expect(result.current.locations).toEqual([]);
  });

  it('adds a new location and maps weather data to cache format', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addOrUpdateLocation(moscowMetric);
    });

    expect(result.current.locations).toHaveLength(1);
    expect(result.current.locations[0]).toEqual({
      id: '55.7558:37.6173',
      name: 'Moscow',
      latitude: 55.7558,
      longitude: 37.6173,
      units: 'metric',
      weather: {
        tempC: 15,
        code: 3,
        fetchedAt: new Date('2026-12-14T15:00:00.000Z').getTime(),
      },
      status: 'success',
    });
  });

  it('updates existing location instead of duplicating when coordinates match', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addOrUpdateLocation(moscowMetric);
      result.current.addOrUpdateLocation(parisMetric);
    });

    expect(result.current.locations).toHaveLength(2);

    vi.setSystemTime(new Date('2026-12-14T16:30:00.000Z'));

    act(() => {
      result.current.addOrUpdateLocation({
        ...moscowMetric,
        temperature: 68,
        code: 0,
        units: 'imperial',
      });
    });

    expect(result.current.locations).toHaveLength(2);
    expect(result.current.locations[0]).toMatchObject({
      id: '55.7558:37.6173',
      units: 'imperial',
      weather: {
        tempC: 20,
        code: 0,
        fetchedAt: new Date('2026-12-14T16:30:00.000Z').getTime(),
      },
      status: 'success',
    });
  });

  it('removes a location by id', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addOrUpdateLocation(moscowMetric);
      result.current.addOrUpdateLocation(parisMetric);
    });

    const parisId = result.current.locations[1].id;

    act(() => {
      result.current.removeLocation(parisId);
    });

    expect(result.current.locations).toHaveLength(1);
    expect(result.current.locations[0].name).toBe('Moscow');
  });

  describe('refetch lifecycle transitions (updateLocation)', () => {
    it('sets status to loading while preserving existing cached weather', () => {
      const { result } = renderHook(() => useSavedLocations());

      act(() => {
        result.current.addOrUpdateLocation(moscowMetric);
      });

      const initialWeather = result.current.locations[0].weather;

      act(() => {
        result.current.updateLocation('55.7558:37.6173', { status: 'loading' });
      });

      expect(result.current.locations[0].status).toBe('loading');
      expect(result.current.locations[0].weather).toEqual(initialWeather);
      expect(result.current.locations[0].error).toBeUndefined();
    });

    it('sets status to error, stores error message, and preserves cached weather', () => {
      const { result } = renderHook(() => useSavedLocations());

      act(() => {
        result.current.addOrUpdateLocation(moscowMetric);
        result.current.updateLocation('55.7558:37.6173', { status: 'loading' });
      });

      const initialWeather = result.current.locations[0].weather;

      act(() => {
        result.current.updateLocation('55.7558:37.6173', {
          status: 'error',
          error: 'Failed to refresh weather',
        });
      });

      expect(result.current.locations[0]).toMatchObject({
        status: 'error',
        error: 'Failed to refresh weather',
        weather: initialWeather,
      });
    });

    it('sets status to success, updates weather/units/fetchedAt, and clears previous error', () => {
      const { result } = renderHook(() => useSavedLocations());

      act(() => {
        result.current.addOrUpdateLocation(moscowMetric);
        result.current.updateLocation('55.7558:37.6173', {
          status: 'error',
          error: 'Network error',
        });
      });

      vi.setSystemTime(new Date('2026-12-14T18:00:00.000Z'));

      act(() => {
        result.current.updateLocation('55.7558:37.6173', {
          status: 'success',
          data: {
            ...moscowMetric,
            temperature: 50,
            code: 61,
            units: 'imperial',
          },
        });
      });

      expect(result.current.locations[0]).toEqual({
        id: '55.7558:37.6173',
        name: 'Moscow',
        latitude: 55.7558,
        longitude: 37.6173,
        units: 'imperial',
        weather: {
          tempC: 10,
          code: 61,
          fetchedAt: new Date('2026-12-14T18:00:00.000Z').getTime(),
        },
        status: 'success',
        error: undefined,
      });
    });
  });
});
