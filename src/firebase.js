import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { initializeAppCheck, ReCaptchaV3Provider } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-check.js';
import { getFirestore, collection, query, orderBy, onSnapshot } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';
import { hasFirebaseConfig } from './config.js';
import { DEMO_PRODUCTS } from './data.js';

let appCheckInitialized = false;
let unsubscribeFn = null;

function getFirebaseApp(config) {
  const existing = getApps().find((app) => app.name === 'cardapio-app');
  if (existing) return existing;
  return initializeApp(config, 'cardapio-app');
}

function initAppCheck(app, recaptchaKey) {
  if (!recaptchaKey || appCheckInitialized) return;
  try {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(recaptchaKey),
      isTokenAutoRefreshEnabled: true
    });
    appCheckInitialized = true;
  } catch (error) {
    console.warn('App Check initialization failed:', error.message);
  }
}

export function subscribeProducts(config, onProducts, onStatus) {
  const emitDemo = () => {
    onStatus('demo');
    onProducts(DEMO_PRODUCTS);
    return null;
  };

  if (!hasFirebaseConfig(config)) {
    return emitDemo();
  }

  try {
    const app = getFirebaseApp(config);
    initAppCheck(app, config.recaptchaKey);
    const db = getFirestore(app);

    onStatus('connecting');
    const productsQuery = query(collection(db, 'produtos'), orderBy('ordem'), orderBy('categoria'));

    unsubscribeFn = onSnapshot(productsQuery, (snapshot) => {
      if (snapshot.empty) {
        onStatus('empty');
        onProducts(DEMO_PRODUCTS);
        return;
      }

      const products = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      onStatus('connected');
      onProducts(products);
    }, (error) => {
      console.error('Firestore onSnapshot error:', error);
      onStatus('error', error.message);
      emitDemo();
    });

    return unsubscribeFn;
  } catch (error) {
    console.error('Firebase init error:', error);
    onStatus('error', error.message);
    return emitDemo();
  }
}

export function cleanupSubscription() {
  if (typeof unsubscribeFn === 'function') {
    unsubscribeFn();
    unsubscribeFn = null;
  }
}
