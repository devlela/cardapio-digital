import { STORAGE_KEYS, safeParseJSON, isValidFirebaseConfig } from './utils.js';

export function getConfig() {
  return safeParseJSON(localStorage.getItem(STORAGE_KEYS.FB_CONFIG), null);
}

export function saveConfig(config) {
  localStorage.setItem(STORAGE_KEYS.FB_CONFIG, JSON.stringify(config));
}

export function hasFirebaseConfig(config) {
  return isValidFirebaseConfig(config);
}

export function getCartState() {
  return safeParseJSON(localStorage.getItem(STORAGE_KEYS.CART_STATE), {});
}

export function saveCartState(cart) {
  localStorage.setItem(STORAGE_KEYS.CART_STATE, JSON.stringify(cart));
}
