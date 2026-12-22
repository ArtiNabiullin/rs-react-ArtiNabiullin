import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { SearchForm } from './SearchForm';

describe('SearchForm', () => {
  it('submits the trimmed search value', async () => {
    const onSearch = vi.fn();
    const user = userEvent.setup();

    render(<SearchForm initialSearch="" onSearch={onSearch} />);

    await user.type(screen.getByRole('textbox', { name: /character search/iu }), '  Morty  ');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith('Morty');
  });
});
