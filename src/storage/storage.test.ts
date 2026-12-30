import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadCartFromStorage, saveCartToStorage } from './storage';

describe('cart localStorage helpers', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns an empty cart when storage is empty', () => {
    expect(loadCartFromStorage()).toEqual({});
  });

  it('loads a valid saved cart', () => {
    localStorage.setItem('app_cart', JSON.stringify({ 1: 2, 3: 1 }));
    expect(loadCartFromStorage()).toEqual({ 1: 2, 3: 1 });
  });

  it('returns an empty cart for invalid JSON', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem('app_cart', '{invalid');

    expect(loadCartFromStorage()).toEqual({});
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });

  it('saves a cart to localStorage', () => {
    saveCartToStorage({ 1: 3 });
    expect(JSON.parse(localStorage.getItem('app_cart') ?? '{}')).toEqual({ 1: 3 });
  });

  it('shows an error when the cart cannot be saved', () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage is unavailable');
    });

    saveCartToStorage({ 1: 3 });

    expect(errorSpy).toHaveBeenCalled();
    vi.restoreAllMocks();
  });
});
