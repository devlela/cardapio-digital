import { getConfig, saveConfig, hasFirebaseConfig } from './config.js';
import { subscribeProducts, cleanupSubscription } from './firebase.js';
import { initCart, addToCart, changeQty, clearCart, getCartCount, getCart } from './cart.js';
import { renderTabs, renderGrid, renderCartItems, setStatus, updateCartCount, showToast, getElements, setDemoMode } from './ui.js';
import { DEMO_PRODUCTS } from './data.js';

let allProducts = [];
let activeCategory = 'Todos';
let searchQuery = '';
let onlyAvailable = false;
let whatsappNumber = '';

const elements = getElements();
const cart = initCart();
updateCartCount(getCartCount());

function safeConfigValue(config, key) {
  return config && config[key] ? String(config[key]).trim() : '';
}

function refresh() {
  renderTabs(allProducts, activeCategory);
  renderGrid(allProducts, activeCategory, searchQuery, onlyAvailable);
  renderCartItems(getCart(), allProducts);
  updateCartCount(getCartCount());
  attachGridListeners();
  attachCartListeners();
  attachTabListeners();
}

function attachGridListeners() {
  elements.grid.querySelectorAll('.add-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.id;
      addToCart(productId);
      showToast('✅ Item adicionado ao carrinho');
      refresh();
    });
  });
}

function attachCartListeners() {
  elements.cartItems.querySelectorAll('.qty-btn').forEach((button) => {
    const productId = button.dataset.id;
    const action = button.dataset.action;
    button.addEventListener('click', () => {
      changeQty(productId, action === 'increase' ? 1 : -1);
      refresh();
    });
  });
}

function attachTabListeners() {
  elements.tabs.querySelectorAll('.tab').forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      refresh();
    });
  });
}

function handleProducts(products) {
  allProducts = products.map((product) => ({ ...product, disponivel: product.disponivel !== false }));
  refresh();
}

function handleStatus(state, message = '') {
  setStatus(state, message);
  if (state === 'demo') {
    setDemoMode(true);
  }
}

function initControls() {
  elements.searchInput.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    refresh();
  });

  elements.toggleAvailable.addEventListener('click', () => {
    onlyAvailable = !onlyAvailable;
    elements.toggleAvailable.classList.toggle('active', onlyAvailable);
    elements.toggleAvailable.textContent = onlyAvailable ? 'Só disponíveis' : 'Mostrar todos';
    refresh();
  });

  elements.clearCartBtn.addEventListener('click', () => {
    clearCart();
    refresh();
    showToast('Carrinho limpo');
  });

  elements.overlay.addEventListener('click', closeCart);
  document.getElementById('cartBtn').addEventListener('click', openCart);
}

function loadFirebase() {
  const config = getConfig();
  whatsappNumber = safeConfigValue(config, 'whatsapp');

  if (!hasFirebaseConfig(config)) {
    handleStatus('demo');
    handleProducts(DEMO_PRODUCTS);
    return;
  }

  subscribeProducts(config, handleProducts, handleStatus);
}

window.openCart = function () {
  renderCartItems(getCart(), allProducts);
  elements.drawer.classList.add('open');
  elements.overlay.classList.add('open');
};

window.closeCart = function () {
  elements.drawer.classList.remove('open');
  elements.overlay.classList.remove('open');
};

window.sendWhatsApp = function () {
  const name = elements.nomeCliente.value.trim() || 'Cliente';
  const number = whatsappNumber || prompt('Número WhatsApp do restaurante (com DDD, sem espaços):');
  if (!number) {
    showToast('Número do WhatsApp não informado');
    return;
  }

  const cartItems = getCart();
  const entries = Object.entries(cartItems);
  if (!entries.length) {
    showToast('Carrinho vazio');
    return;
  }

  let total = 0;
  let message = `*Pedido — ${name}*\n\n`;
  entries.forEach(([productId, qty]) => {
    const product = allProducts.find((item) => item.id === productId);
    if (!product) return;
    const subTotal = Number(product.preco || 0) * qty;
    total += subTotal;
    message += `• ${product.nome} x${qty} — ${formatCartCurrency(subTotal)}\n`;
  });
  message += `\n*Total: ${formatCartCurrency(total)}*`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, '_blank');
};

function formatCartCurrency(value) {
  return 'R$ ' + Number(value || 0).toFixed(2).replace('.', ',');
}

window.openConfig = function () {
  const config = getConfig() || {};
  ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'whatsapp', 'recaptchaKey'].forEach((key) => {
    const el = document.getElementById('cf_' + key);
    if (el) el.value = config[key] || '';
  });
  elements.configModal.style.display = 'flex';
};

window.closeConfig = function () {
  elements.configModal.style.display = 'none';
};

window.saveConfig = function () {
  const cfg = {};
  ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId', 'whatsapp', 'recaptchaKey'].forEach((key) => {
    const el = document.getElementById('cf_' + key);
    const value = el ? el.value.trim() : '';
    if (value) cfg[key] = value;
  });

  if (!cfg.projectId) {
    alert('Preencha pelo menos o Project ID');
    return;
  }

  saveConfig(cfg);
  window.location.reload();
};

function init() {
  initControls();
  refresh();
  loadFirebase();
}

window.addEventListener('beforeunload', () => cleanupSubscription());
init();
