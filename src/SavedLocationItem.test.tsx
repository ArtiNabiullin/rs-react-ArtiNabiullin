import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchWeatherByCoords } from './api/fetchWeatherByCoords';
import { SavedLocationItem } from './SavedLocationItem';
import type { SavedLocation, WeatherData } from './types/types';

vi.mock('./api/fetchWeatherByCoords', () => ({
  fetchWeatherByCoords: vi.fn(),
}));

const baseLocation: SavedLocation = {
  id: '51.5074:-0.1278',
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  units: 'metric',
  weather: {
    tempC: 18,
    code: 2,
    fetchedAt: new Date('2026-12-14T15:00:00.000Z').getTime(),
  },
  status: 'idle',
};

describe('SavedLocationItem', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('shows cached metric weather and removes the location', async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();

    render(<SavedLocationItem location={baseLocation} onUpdate={vi.fn()} onRemove={onRemove} />);

    expect(screen.getByText(/18\s*°C/iu)).toBeInTheDocument();
    expect(screen.getByText(/London/iu)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /remove/iu }));

    expect(onRemove).toHaveBeenCalledWith(baseLocation.id);
  });

  it('shows imperial weather and the no-cache state', () => {
    const imperialLocation: SavedLocation = {
      ...baseLocation,
      units: 'imperial',
      weather: {
        tempC: 20,
        code: 0,
        fetchedAt: Date.now(),
      },
    };

    const { rerender } = render(
      <SavedLocationItem location={imperialLocation} onUpdate={vi.fn()} onRemove={vi.fn()} />,
    );

    expect(screen.getByText(/68\s*°F/iu)).toBeInTheDocument();

    rerender(
      <SavedLocationItem
        location={{ ...baseLocation, weather: undefined }}
        onUpdate={vi.fn()}
        onRemove={vi.fn()}
      />,
    );

    expect(screen.getByText(/No weather data yet/iu)).toBeInTheDocument();
  });

  it('shows loading and error states', () => {
    const { rerender } = render(
      <SavedLocationItem
        location={{ ...baseLocation, status: 'loading' }}
        onUpdate={vi.fn()}
        onRemove={vi.fn()}
      />,
    );

    expect(screen.getByText(/Refreshing/iu)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /refresh/iu })).toBeDisabled();

    rerender(
      <SavedLocationItem
        location={{ ...baseLocation, status: 'error', error: 'Network unavailable' }}
        onUpdate={vi.fn()}
        onRemove={vi.fn()}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Network unavailable');
  });

  it('refetches weather and reports success', async () => {
    const user = userEvent.setup();
    const onUpdate = vi.fn();
    const refreshed: WeatherData = {
      city: 'London',
      temperature: 20,
      description: 'Clear sky',
      units: 'metric',
      latitude: 51.5074,
      longitude: -0.1278,
      code: 0,
    };

    vi.mocked(fetchWeatherByCoords).mockResolvedValueOnce(refreshed);

    render(<SavedLocationItem location={baseLocation} onUpdate={onUpdate} onRemove={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /refresh/iu }));

    expect(onUpdate).toHaveBeenCalledWith(baseLocation.id, { status: 'loading' });
    await waitFor(() => {
      expect(onUpdate).toHaveBeenCalledWith(baseLocation.id, {
        status: 'success',
        data: refreshed,
      });
    });
  });

  it('reports a refetch failure', async () => {
    const user = userEvent.setup();
    const onUpdate = vi.fn();

    vi.mocked(fetchWeatherByCoords).mockRejectedValueOnce(new Error('Refresh failed'));

    render(<SavedLocationItem location={baseLocation} onUpdate={onUpdate} onRemove={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /refresh/iu }));

    await waitFor(() => {
      expect(onUpdate).toHaveBeenCalledWith(baseLocation.id, {
        status: 'error',
        error: 'Refresh failed',
      });
    });
  });
});
