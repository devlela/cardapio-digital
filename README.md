# 🍔 Cardápio Digital — Integração Firebase

Cardápio digital dinâmico em HTML/CSS/JS puro, integrado ao Firebase Firestore.

---

## � ⚠️ SEGURANÇA — Leia Primeiro!

**Antes de usar em produção**, você DEVE:**

1. ✅ **Aplicar Security Rules restritas** → [Guia em `SECURITY.md`](./SECURITY.md)
2. ✅ **Ativar App Check (reCAPTCHA v3)** → [Guia passo a passo em `APP_CHECK_SETUP.md`](./APP_CHECK_SETUP.md)
3. ✅ **Usar HTTPS** → Firebase Hosting recomendado

**Sem esses passos, sua base fica vulnerável a:**
- Acesso não autorizado
- DDoS e rate limiting
- Manipulação de dados

👉 **[Para configurar App Check agora clique aqui](./APP_CHECK_SETUP.md)** (15 min)

---

## �📁 Estrutura dos Arquivos

```
cardapio-digital/
├── index.html          # Cardápio completo (frontend)
├── package.json        # Dependências e scripts Vite
├── seed-firebase.js    # Script para popular o Firestore
├── firestore.rules     # Security Rules (copie para Firebase Console)
├── SECURITY.md         # Guia de segurança geral
├── APP_CHECK_SETUP.md  # Guia passo a passo do App Check + reCAPTCHA
├── README.md
└── src/                # Códigos JavaScript modulares do app
```

---

## 🚀 Como Configurar

### 1. Instalar dependências

Instale as dependências do projeto com:

```bash
npm install
```

### 2. Rodar em desenvolvimento

```bash
npm run dev
```

Abra o endereço exibido no terminal (`http://localhost:5173` por padrão).

> Não abra o app via `file://`. Use o servidor de desenvolvimento do Vite para carregar os módulos corretamente.

### 3. Criar Projeto no Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Clique em **Adicionar projeto**
3. Vá em **Firestore Database → Criar banco de dados** (modo produção ou teste)
4. Vá em **Configurações do projeto → Seus aplicativos → Web** e copie as credenciais

### 4. Configurar no Cardápio

Abra o app no navegador e clique em **⚙ Configurar** na barra de status. Cole as credenciais do Firebase:

| Campo | Onde encontrar |
|---|---|
| API Key | Firebase Console → Configurações → Geral |
| Auth Domain | `seu-projeto.firebaseapp.com` |
| Project ID | Nome do projeto |
| Storage Bucket | `seu-projeto.appspot.com` |
| Messaging Sender ID | Configurações do projeto |
| App ID | Configurações do projeto |
| Número WhatsApp | Ex: `5511999998888` |

Clique em **Salvar e Conectar** — a página recarrega e busca os produtos do Firestore.

---

### 5. Popular o Banco de Dados

**Opção A — Manual no Console Firebase:**
- Acesse Firestore → Criar coleção → Nome: `produtos`
- Adicione documentos com os campos: `nome`, `categoria`, `preco`, `descricao`, `emoji`, `disponivel`, `ordem`

**Opção B — Script automático:**
```bash
# Baixe a chave de serviço em:
# Firebase Console → Configurações → Contas de serviço → Gerar nova chave privada
# Salve como serviceAccountKey.json na mesma pasta

npm install
npm run seed
```

---

## 📦 Estrutura do Documento Firestore

```json
{
  "nome": "X-Burguer Clássico",
  "categoria": "Lanches",
  "preco": 22.90,
  "descricao": "Pão brioche, carne 150g, queijo, alface, tomate e molho especial.",
  "emoji": "🍔",
  "imagem": "https://url-opcional.com/foto.jpg",
  "disponivel": true,
  "ordem": 1
}
```

> O campo `imagem` é opcional. Se preenchido, exibe a foto; caso contrário, usa o emoji.

---

## ✅ Funcionalidades

- [x] Cardápio dinâmico via Firestore
- [x] Filtro por categorias
- [x] Carrinho de compras com controle de quantidade
- [x] Cálculo automático do total
- [x] Envio de pedido via WhatsApp formatado
- [x] Modo demo (sem Firebase configurado)
- [x] Configuração visual sem editar código
- [x] Design responsivo (mobile/desktop)
- [x] Suporte a imagens via Firebase Storage (campo `imagem`)

---

## 🔧 Adicionar/Editar Produtos

Edite diretamente no **Firestore Console** — sem painel admin necessário:
1. Acesse `console.firebase.google.com`
2. Firestore Database → Coleção `produtos`