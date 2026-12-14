import { vi, describe, it, expect, afterEach } from 'vitest';
import { fetchForecastByCoords } from './fetchForecastByCoords';
import { fetchWeatherByCoords } from './fetchWeatherByCoords';

vi.mock('./fetchForecastByCoords', () => ({
  fetchForecastByCoords: vi.fn(),
}));

describe('fetchWeatherByCoords ', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('calls fetchForecastByCoords and assembles complete WeatherData', async () => {
    vi.mocked(fetchForecastByCoords).mockResolvedValueOnce({
      temperature: 14.2,
      description: 'Light drizzle',
      code: 51,
    });

    const controller = new AbortController();
    const result = await fetchWeatherByCoords(
      'Moscow',
      55.7558,
      37.6173,
      'metric',
      controller.signal,
    );

    expect(fetchForecastByCoords).toHaveBeenCalledTimes(1);
    expect(fetchForecastByCoords).toHaveBeenCalledWith(
      55.7558,
      37.6173,
      'metric',
      controller.signal,
    );

    expect(result).toEqual({
      city: 'Moscow',
      temperature: 14.2,
      description: 'Light drizzle',
      code: 51,
      units: 'metric',
      latitude: 55.7558,
      longitude: 37.6173,
    });
  });

  it('propagates errors from fetchForecastByCoords', async () => {
    vi.mocked(fetchForecastByCoords).mockRejectedValueOnce(new Error('Forecast error: 500'));

    const controller = new AbortController();

    await expect(
      fetchWeatherByCoords('Moscow', 55.7558, 37.6173, 'metric', controller.signal),
    ).rejects.toThrow('Forecast error: 500');
  });
});
