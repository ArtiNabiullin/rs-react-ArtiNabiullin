import { vi, describe, it, expect, afterEach, beforeEach } from 'vitest';
import { fetchForecastByCoords } from './fetchForecastByCoords';

describe('fetchForecastByCoords', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('builds forecast query with celsius and maps temperature, code, and description', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 18.5,
          weather_code: 2,
        },
      }),
    });

    const controller = new AbortController();
    const result = await fetchForecastByCoords(52.52, 13.405, 'metric', controller.signal);

    const [calledUrl, calledOptions] = fetchMock.mock.calls[0];
    const parsedUrl = new URL(calledUrl);

    expect(parsedUrl.searchParams.get('latitude')).toBe('52.52');
    expect(parsedUrl.searchParams.get('longitude')).toBe('13.405');
    expect(parsedUrl.searchParams.get('current')).toBe('temperature_2m,weather_code');
    expect(parsedUrl.searchParams.get('temperature_unit')).toBe('celsius');
    expect(calledOptions).toEqual({ signal: controller.signal });
    expect(result).toEqual({
      temperature: 18.5,
      code: 2,
      description: 'Partly cloudy',
    });
  });

  it('passes temperature_unit=fahrenheit when units are imperial', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 68,
          weather_code: 0,
        },
      }),
    });

    const controller = new AbortController();
    const result = await fetchForecastByCoords(40.7128, -74.006, 'imperial', controller.signal);

    const [calledUrl] = fetchMock.mock.calls[0];
    const parsedUrl = new URL(calledUrl);

    expect(parsedUrl.searchParams.get('temperature_unit')).toBe('fahrenheit');
    expect(result).toEqual({
      temperature: 68,
      code: 0,
      description: 'Clear sky',
    });
  });

  it('throws an error when the HTTP response is not ok', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 503,
    });

    const controller = new AbortController();

    await expect(fetchForecastByCoords(52.52, 13.405, 'metric', controller.signal)).rejects.toThrow(
      'Forecast error: 503',
    );
  });
});
