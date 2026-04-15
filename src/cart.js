import { getCartState, saveCartState } from './config.js';

let cart = {};

export function initCart() {
  cart = getCartState() || {};
  return cart;
}

export function addToCart(productId) {
  cart[productId] = (cart[productId] || 0) + 1;
  saveCartState(cart);
  return cart;
}

export function changeQty(productId, delta) {
  if (!cart[productId]) return cart;
  cart[productId] = cart[productId] + delta;
  if (cart[productId] <= 0) {
    delete cart[productId];
  }
  saveCartState(cart);
  return cart;
}

export function clearCart() {
  cart = {};
  saveCartState(cart);
  return cart;
}

export function getCart() {
  return cart;
}

export function getCartCount() {
  return Object.values(cart).reduce((sum, value) => sum + value, 0);
}

export function getCartTotal(products) {
  return Object.entries(cart).reduce((total, [id, qty]) => {
    const product = products.find((item) => item.id === id);
    if (!product) return total;
    return total + Number(product.preco || 0) * qty;
  }, 0);
}
