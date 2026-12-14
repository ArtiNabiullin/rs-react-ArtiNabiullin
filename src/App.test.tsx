import { render, screen, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, afterEach } from 'vitest';
import { App } from './App';
import { fetchWeather } from './api/fetchWeather';
import userEvent from '@testing-library/user-event';
import type { WeatherData } from './types/types';
import { CityNotFoundError } from './types/classes';

vi.mock('./api/fetchWeather', () => ({
  fetchWeather: vi.fn(),
}));

describe('App rendering and initial state', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('allows the user to enter a city', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });

    await user.type(searchInput, 'Moscow');

    expect(searchInput).toHaveValue('Moscow');
  });

  it('fetches and displays weather data for Moscow', async () => {
    const user = userEvent.setup();

    vi.mocked(fetchWeather).mockResolvedValueOnce({
      city: 'Moscow',
      temperature: 15,
      description: 'cloudy',
      units: 'metric',
      latitude: 55.7558,
      longitude: 37.6173,
      code: 3,
    });

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    const submitButton = screen.getByRole('button', { name: /search/iu });

    await user.type(searchInput, 'Moscow');
    await user.click(submitButton);

    expect(await screen.findByText(/Moscow/iu)).toBeInTheDocument();
    expect(screen.getByText(/15\s*°C/iu)).toBeInTheDocument();
    expect(screen.getByText(/cloudy/iu)).toBeInTheDocument();
  });
});

describe('App search and units behavior', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('displays the city after the form is submitted', async () => {
    const user = userEvent.setup();

    vi.mocked(fetchWeather).mockResolvedValueOnce({
      city: 'London',
      temperature: 15,
      description: 'cloudy',
      units: 'metric',
      latitude: 51.5074,
      longitude: -0.1278,
      code: 0,
    });

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });

    await user.type(searchInput, '  London  ');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText(/City:/iu)).toHaveTextContent(/City:\s*London$/iu);
  });

  it('does not show results for an empty search', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    await user.type(searchInput, '{enter}');

    expect(fetchWeather).not.toHaveBeenCalled();
    expect(screen.queryByText(/City:/iu)).not.toBeInTheDocument();
    expect(screen.queryByText(/\d+\s*°[CF]/iu)).not.toBeInTheDocument();
    expect(container.querySelector('section, article')).not.toBeInTheDocument();
  });

  it('the selected units of measurement work correctly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const unitsSelect = screen.getByRole('combobox', { name: /units/iu });

    await user.selectOptions(unitsSelect, 'imperial');

    expect(unitsSelect).toHaveValue('imperial');
  });
});

describe('Verifying that a promise resolves correctly', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('displays "Loading weather…" during the request and hides it after the response', async () => {
    let resolveWeather!: (data: WeatherData) => void;

    vi.mocked(fetchWeather).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveWeather = resolve;
        }),
    );

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    const submitButton = screen.getByRole('button', { name: /search/iu });

    await userEvent.type(searchInput, 'London');
    await userEvent.click(submitButton);

    expect(await screen.findByText('Loading weather...')).toBeInTheDocument();

    resolveWeather({
      city: 'London',
      temperature: 20,
      description: 'Clear sky',
      units: 'metric',
      latitude: 51.5074,
      longitude: -0.1278,
      code: 0,
    });

    await waitFor(() => {
      expect(screen.queryByText('Loading weather...')).not.toBeInTheDocument();
    });

    expect(screen.getByText(/20\s*°C/iu)).toBeInTheDocument();
  });

  it('the message "city not found" is displayed', async () => {
    const user = userEvent.setup();

    vi.mocked(fetchWeather).mockRejectedValueOnce(new CityNotFoundError('Paris'));

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    const submitButton = screen.getByRole('button', { name: /search/iu });

    await user.type(searchInput, 'Paris');
    await user.click(submitButton);

    expect(await screen.findByText(/city not found\. check the name\./iu)).toBeInTheDocument();
  });

  it('rejecting a Promise with a standard error.', async () => {
    const user = userEvent.setup();
    let rejectWeather!: (reason?: unknown) => void;

    vi.mocked(fetchWeather).mockImplementationOnce(
      () =>
        new Promise((_, reject) => {
          rejectWeather = reject;
        }),
    );

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    const submitButton = screen.getByRole('button', { name: /search/iu });

    await user.type(searchInput, 'Paris');
    await user.click(submitButton);

    expect(await screen.findByText(/loading weather\.\.\./iu)).toBeInTheDocument();

    rejectWeather(new Error('Network error'));

    await waitFor(() => {
      expect(screen.queryByText(/loading weather\.\.\./iu)).not.toBeInTheDocument();
    });

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/Unable to load the weather. Please try again./iu);
  });

  it('the previous card remains until the next one loads', async () => {
    const user = userEvent.setup();
    let rejectSecondWeather!: (reason?: unknown) => void;

    vi.mocked(fetchWeather)
      .mockResolvedValueOnce({
        city: 'London',
        temperature: 15,
        description: 'cloudy',
        units: 'metric',
        latitude: 51.5074,
        longitude: -0.1278,
        code: 0,
      })
      .mockImplementationOnce(
        () =>
          new Promise((_, reject) => {
            rejectSecondWeather = reject;
          }),
      );

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    const submitButton = screen.getByRole('button', { name: /search/iu });

    await user.type(searchInput, 'London');
    await user.click(submitButton);

    expect(await screen.findByText(/London/iu)).toBeInTheDocument();
    expect(screen.queryByText(/Data from the previous search are shown/iu)).not.toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'Paris');
    await user.click(submitButton);

    expect(await screen.findByText(/loading weather\.\.\./iu)).toBeInTheDocument();
    expect(screen.getByText(/London/iu)).toBeInTheDocument();
    expect(screen.getByText(/Data from the previous search are shown/iu)).toBeInTheDocument();

    rejectSecondWeather(new Error('Network error'));
    expect(await screen.findByRole('alert')).toBeInTheDocument();

    expect(screen.getByText(/London/iu)).toBeInTheDocument();
    expect(screen.getByText(/Data from the previous search are shown/iu)).toBeInTheDocument();
  });

  it('when a new request is entered, it does not overwrite the old one.', async () => {
    const user = userEvent.setup();

    let resolveFirst!: (data: WeatherData) => void;
    let resolveSecond!: (data: WeatherData) => void;
    let firstSignal: AbortSignal | undefined;

    vi.mocked(fetchWeather)
      .mockImplementationOnce((_city, _units, signal) => {
        firstSignal = signal;
        return new Promise((resolve) => {
          resolveFirst = resolve;
        });
      })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveSecond = resolve;
          }),
      );

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });
    const submitButton = screen.getByRole('button', { name: /search/iu });

    await user.type(searchInput, 'London');
    await user.click(submitButton);

    await user.clear(searchInput);
    await user.type(searchInput, 'Paris');
    await user.click(submitButton);

    expect(firstSignal?.aborted).toBe(true);

    resolveSecond({
      city: 'Paris',
      temperature: 22,
      description: 'sunny',
      units: 'metric',
      latitude: 48.8566,
      longitude: 2.3522,
      code: 5,
    });

    expect(await screen.findByText(/Paris/iu)).toBeInTheDocument();
    expect(screen.getByText(/22\s*°C/iu)).toBeInTheDocument();

    resolveFirst({
      city: 'London',
      temperature: 10,
      description: 'rainy',
      units: 'metric',
      latitude: 51.5074,
      longitude: -0.1278,
      code: 0,
    });

    await waitFor(() => {
      expect(screen.getByText(/Paris/iu)).toBeInTheDocument();
      expect(screen.queryByText(/London/iu)).not.toBeInTheDocument();
      expect(screen.queryByText(/rainy/iu)).not.toBeInTheDocument();
    });
  });
});
