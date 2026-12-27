import type { CartState } from '../types/StorageTypes';

const CARD_STORAGE_KEY = 'app_cart';

export function loadCartFromStorage(): CartState {
  try {
    const raw = localStorage.getItem(CARD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.error('Error reading cart from localStorage:', error);
    return {};
  }
}

export function saveCartToStorage(cart: CartState): void {
  try {
    localStorage.setItem(CARD_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error('Error saving cart to localStorage:', error);
  }
}
