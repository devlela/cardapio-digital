import { formatCurrency } from './utils.js';

const elements = {
  tabs: document.getElementById('tabs'),
  grid: document.getElementById('grid'),
  fbDot: document.getElementById('fbDot'),
  fbMsg: document.getElementById('fbMsg'),
  cartCount: document.getElementById('cartCount'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  whatsappBtn: document.getElementById('whatsappBtn'),
  nomeCliente: document.getElementById('nomeCliente'),
  drawer: document.getElementById('drawer'),
  overlay: document.getElementById('overlay'),
  configModal: document.getElementById('configModal'),
  searchInput: document.getElementById('searchInput'),
  toggleAvailable: document.getElementById('toggleAvailable'),
  clearCartBtn: document.getElementById('clearCartBtn'),
  toast: document.getElementById('toast'),
};

export function setStatus(state, message = '') {
  const statusMap = {
    connecting: ['', 'Conectando ao Firebase...'],
    connected: ['connected', '✅ Firebase conectado — dados em tempo real'],
    empty: ['connected', '⚠ Coleção vazia — exibindo demo. Adicione produtos no Firestore.'],
    demo: ['error', '⚠ Modo demo — configure o Firebase para dados reais'],
    error: ['error', `❌ Erro Firebase: ${message}`]
  };

  const [cls, label] = statusMap[state] || ['', ''];
  elements.fbDot.className = 'fb-dot ' + cls;
  elements.fbMsg.textContent = label;
}

export function renderTabs(products, activeCategory) {
  const categories = ['Todos', ...new Set(products.map((product) => product.categoria || 'Outros'))];
  elements.tabs.innerHTML = categories.map((category) => {
    const activeClass = category === activeCategory ? ' active' : '';
    return `<button class="tab${activeClass}" data-category="${category}">${category}</button>`;
  }).join('');
}

export function renderGrid(products, activeCategory, searchQuery, onlyAvailable) {
  const filtered = products.filter((product) => {
    const matchCategory = activeCategory === 'Todos' || product.categoria === activeCategory;
    const isAvailable = onlyAvailable ? product.disponivel !== false : true;
    const query = searchQuery.toLowerCase().trim();
    const matchSearch = !query || [product.nome, product.descricao, product.categoria].some((field) =>
      String(field || '').toLowerCase().includes(query)
    );
    return matchCategory && isAvailable && matchSearch;
  });

  if (filtered.length === 0) {
    elements.grid.innerHTML = '<div class="empty-state">Nenhum produto encontrado.</div>';
    return;
  }

  elements.grid.innerHTML = filtered.map((product) => {
    const unavailable = product.disponivel === false;
    const disabledClass = unavailable ? ' disabled' : '';
    const badge = unavailable ? '<span class="badge unavailable">Indisponível</span>' : '';
    return `
      <div class="card${disabledClass}">
        <div class="card-img">
          ${product.imagem ? `<img src="${product.imagem}" alt="${product.nome}" loading="lazy">` : `<span>${product.emoji || '🍽'}</span>`}
          ${badge}
        </div>
        <div class="card-body">
          <div class="card-category">${product.categoria || 'Sem categoria'}</div>
          <div class="card-name">${product.nome}</div>
          <div class="card-desc">${product.descricao || ''}</div>
          <div class="card-footer">
            <span class="card-price">${formatCurrency(product.preco)}</span>
            <button class="add-btn" ${unavailable ? 'disabled' : ''} data-id="${product.id}" title="Adicionar">+</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

export function renderCartItems(cart, products) {
  const productIds = Object.keys(cart);
  if (productIds.length === 0) {
    elements.cartItems.innerHTML = '<div class="empty-cart">Seu carrinho está vazio 🛒</div>';
    elements.whatsappBtn.disabled = true;
    elements.cartTotal.textContent = formatCurrency(0);
    return;
  }

  let total = 0;
  elements.whatsappBtn.disabled = false;
  elements.cartItems.innerHTML = productIds.map((productId) => {
    const product = products.find((item) => item.id === productId);
    if (!product) return '';
    const quantity = cart[productId];
    const subTotal = Number(product.preco || 0) * quantity;
    total += subTotal;
    return `
      <div class="cart-item">
        <span class="ci-emoji">${product.emoji || '🍽'}</span>
        <div class="ci-info">
          <div class="ci-name">${product.nome}</div>
          <div class="ci-price">${formatCurrency(subTotal)}</div>
        </div>
        <div class="ci-qty">
          <button class="qty-btn" data-action="decrease" data-id="${product.id}">−</button>
          <span class="qty-val">${quantity}</span>
          <button class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
        </div>
      </div>`;
  }).join('');

  elements.cartTotal.textContent = formatCurrency(total);
}

export function updateCartCount(count) {
  elements.cartCount.textContent = count;
  elements.cartCount.classList.toggle('visible', count > 0);
}

export function setDemoMode(isDemo) {
  if (isDemo) {
    elements.fbDot.classList.add('error');
  }
}

export function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add('show');
  window.clearTimeout(elements.toast._timeout);
  elements.toast._timeout = window.setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 2200);
}

export function getElements() {
  return elements;
}
