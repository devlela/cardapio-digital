// seed-firebase.js
// Execute com: node seed-firebase.js
// Instale antes: npm install firebase-admin

const admin = require('firebase-admin');

// ⬇ Aponte para o arquivo de credenciais baixado do Console Firebase
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const produtos = [
  // ── LANCHES ────────────────────────────────────────
  {
    nome: 'X-Burguer Clássico',
    categoria: 'Lanches',
    preco: 22.90,
    descricao: 'Pão brioche, carne 150g, queijo, alface, tomate e molho especial.',
    emoji: '🍔',
    disponivel: true,
    ordem: 1,
  },
  {
    nome: 'X-Bacon Duplo',
    categoria: 'Lanches',
    preco: 32.90,
    descricao: 'Dupla de carnes, bacon crocante, cheddar, cebola caramelizada.',
    emoji: '🥓',
    disponivel: true,
    ordem: 2,
  },
  {
    nome: 'X-Frango Crispy',
    categoria: 'Lanches',
    preco: 27.90,
    descricao: 'Frango empanado crocante, maionese de alho, alface e picles.',
    emoji: '🍗',
    disponivel: true,
    ordem: 3,
  },
  {
    nome: 'Veggie Burger',
    categoria: 'Lanches',
    preco: 26.90,
    descricao: 'Hambúrguer de grão-de-bico, rúcula, tomate seco e homus.',
    emoji: '🥗',
    disponivel: true,
    ordem: 4,
  },

  // ── ACOMPANHAMENTOS ────────────────────────────────
  {
    nome: 'Batata Frita P',
    categoria: 'Acompanhamentos',
    preco: 10.90,
    descricao: 'Batatas fritas crocantes com sal e ervas.',
    emoji: '🍟',
    disponivel: true,
    ordem: 1,
  },
  {
    nome: 'Batata Frita G',
    categoria: 'Acompanhamentos',
    preco: 16.90,
    descricao: 'Porção grande de batatas fritas. Serve 2 pessoas.',
    emoji: '🍟',
    disponivel: true,
    ordem: 2,
  },
  {
    nome: 'Onion Rings',
    categoria: 'Acompanhamentos',
    preco: 14.90,
    descricao: 'Anéis de cebola empanados com molho barbecue.',
    emoji: '🧅',
    disponivel: true,
    ordem: 3,
  },

  // ── BEBIDAS ────────────────────────────────────────
  {
    nome: 'Coca-Cola Lata',
    categoria: 'Bebidas',
    preco: 7.00,
    descricao: '350ml gelada.',
    emoji: '🥤',
    disponivel: true,
    ordem: 1,
  },
  {
    nome: 'Suco de Laranja',
    categoria: 'Bebidas',
    preco: 9.90,
    descricao: 'Suco natural de laranja 400ml.',
    emoji: '🍊',
    disponivel: true,
    ordem: 2,
  },
  {
    nome: 'Milk-shake Chocolate',
    categoria: 'Bebidas',
    preco: 18.90,
    descricao: 'Milk-shake cremoso de chocolate com chantilly.',
    emoji: '🥛',
    disponivel: true,
    ordem: 3,
  },
  {
    nome: 'Água Mineral',
    categoria: 'Bebidas',
    preco: 4.00,
    descricao: '500ml sem gás.',
    emoji: '💧',
    disponivel: true,
    ordem: 4,
  },

  // ── SOBREMESAS ─────────────────────────────────────
  {
    nome: 'Brownie com Sorvete',
    categoria: 'Sobremesas',
    preco: 16.90,
    descricao: 'Brownie quentinho com bola de sorvete de baunilha.',
    emoji: '🍫',
    disponivel: true,
    ordem: 1,
  },
  {
    nome: 'Sundae Caramelo',
    categoria: 'Sobremesas',
    preco: 12.90,
    descricao: 'Sorvete de creme com calda de caramelo e amendoim.',
    emoji: '🍨',
    disponivel: true,
    ordem: 2,
  },
];

async function seed() {
  console.log('🔥 Iniciando seed no Firestore...\n');
  const batch = db.batch();

  for (const produto of produtos) {
    const ref = db.collection('produtos').doc();
    batch.set(ref, produto);
    console.log(`  ✅ ${produto.categoria} — ${produto.nome}`);
  }

  await batch.commit();
  console.log(`\n🎉 ${produtos.length} produtos inseridos com sucesso!`);
  console.log('📋 Estrutura da coleção "produtos" no Firestore:');
  console.log(JSON.stringify(produtos[0], null, 2));
  process.exit(0);
}

seed().catch(e => { console.error('❌ Erro:', e); process.exit(1); });