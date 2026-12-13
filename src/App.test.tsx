import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, afterEach } from 'vitest';
import { App } from './App';
import { fetchWeather } from './api/fetchWeather';
import userEvent from '@testing-library/user-event';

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
    });

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });

    await user.type(searchInput, '  London  ');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByText(/City:/iu)).toHaveTextContent(/City:\s*London$/iu);
  });

  it('does not show results for an empty search', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/iu });

    await user.type(searchInput, '{enter}');

    const resultMessage = screen.queryByText(/you have selected the city:/iu);

    expect(resultMessage).not.toBeInTheDocument();
  });

  it('the selected units of measurement work correctly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const unitsSelect = screen.getByRole('combobox', { name: /units/iu });

    await user.selectOptions(unitsSelect, 'imperial');

    expect(unitsSelect).toHaveValue('imperial');
  });
});
