import { render, screen } from '@testing-library/react';
import { vi, describe, it, expect, afterEach } from 'vitest';
import { App } from './App';
import { fetchWeather } from './api/fetchWeather';
import userEvent from '@testing-library/user-event';

vi.mock('./api/fetchWeather', () => ({
  fetchWeather: vi.fn(),
}));

describe('App', () => {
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

    const searchInput = screen.getByRole('textbox', { name: /search/i });

    await user.type(searchInput, 'Moscow');

    expect(searchInput).toHaveValue('Moscow');
  });

  it('displays the city after the form is submitted', async () => {
    const user = userEvent.setup();

    vi.mocked(fetchWeather).mockResolvedValueOnce({
      city: 'London',
      temperature: 15,
      description: 'cloudy',
    });

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/i });

    await user.type(searchInput, '  London  ');
    await user.click(screen.getByRole('button', { name: /search/i }));

    const resultMessage = await screen.findByText(/you have selected the city:/i);

    expect(resultMessage).toHaveTextContent(/you have selected the city:\s*London$/i);
  });

  it('does not show results for an empty search', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/i });

    await user.type(searchInput, '{enter}');

    const resultMessage = screen.queryByText(/you have selected the city:/i);

    expect(resultMessage).not.toBeInTheDocument();
  });

  it('the selected units of measurement work correctly', async () => {
    const user = userEvent.setup();
    render(<App />);

    const unitsSelect = screen.getByRole('combobox', { name: /units/i });

    await user.selectOptions(unitsSelect, 'imperial');

    expect(unitsSelect).toHaveValue('imperial');
  });

  it('fetches and displays weather data for Moscow', async () => {
    const user = userEvent.setup();

    vi.mocked(fetchWeather).mockResolvedValueOnce({
      city: 'Moscow',
      temperature: 15,
      description: 'cloudy',
    });

    render(<App />);

    const searchInput = screen.getByRole('textbox', { name: /search/i });
    const submitButton = screen.getByRole('button', { name: /search/i });

    await user.type(searchInput, 'Moscow');
    await user.click(submitButton);

    const resultCity = await screen.findByText(/Moscow/i);
    const resultTemperature = screen.getByText(/15\s*°C/i);
    const resultDescription = screen.getByText(/cloudy/i);
    expect(resultCity).toBeInTheDocument();
    expect(resultTemperature).toBeInTheDocument();
    expect(resultDescription).toBeInTheDocument();
  });
});
