import { describe, expect, it } from 'vitest';
import cartReducer, { decreaseCart, deleteFromCart, increaseCart } from './cartSlice';
import { store } from './store';

describe('cartSlice', () => {
  it('adds an item and increments its quantity', () => {
    const added = cartReducer({}, increaseCart(1));
    expect(added).toEqual({ 1: 1 });

    expect(cartReducer(added, increaseCart(1))).toEqual({ 1: 2 });
  });

  it('decrements quantities and removes an item at quantity one', () => {
    expect(cartReducer({ 1: 2 }, decreaseCart(1))).toEqual({ 1: 1 });
    expect(cartReducer({ 1: 1 }, decreaseCart(1))).toEqual({});
  });

  it('ignores decrementing a missing item', () => {
    expect(cartReducer({}, decreaseCart(1))).toEqual({});
  });

  it('removes an item explicitly', () => {
    expect(cartReducer({ 1: 2, 2: 1 }, deleteFromCart(1))).toEqual({ 2: 1 });
  });

  it('saves the cart after an item is added', async () => {
    localStorage.clear();
    store.dispatch(deleteFromCart(1));
    store.dispatch(increaseCart(5));
    await new Promise((resolve) => {
      setTimeout(resolve, 0);
    });

    expect(JSON.parse(localStorage.getItem('app_cart') ?? '{}')).toEqual({ 5: 1 });
  });
});
