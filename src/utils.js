export const STORAGE_KEYS = {
  FB_CONFIG: 'fbConfig',
  CART_STATE: 'cartState'
};

export function safeParseJSON(value, fallback = null) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (e) {
    return fallback;
  }
}

export function formatCurrency(amount) {
  return 'R$ ' + Number(amount || 0).toFixed(2).replace('.', ',');
}

export function isValidFirebaseConfig(cfg) {
  return !!(cfg && cfg.apiKey && cfg.authDomain && cfg.projectId && cfg.storageBucket && cfg.messagingSenderId && cfg.appId);
}

export function createSlug(value) {
  return String(value || '').toLowerCase().trim();
}

export function clampString(value, maxLength) {
  const text = String(value || '');
  return text.length > maxLength ? text.slice(0, maxLength - 1) + '…' : text;
}
