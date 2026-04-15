# 🔒 Guia de Segurança Firebase — Cardápio Digital

## ⚠️ Situação Atual (Problema)

Sua aplicação está **expondo o Firestore** para leitura pública sem proteção adequada:

- ✅ Credenciais salvas no `localStorage` (correto para cliente)
- ❌ **Security Rules provavelmente estão no modo teste** (permite leitura/escrita sem limite)
- ❌ **Sem App Check** (qualquer person/bot pode acessar sua base)
- ❌ **Risco de rate limiting e abuso** (alguém pode fazer DDoS)

---

## 🛡️ Como Proteger (Passo a Passo)

### **Passo 1: Aplicar as Security Rules Corretas** ⭐

1. Acesse **Firebase Console** → seu projeto
2. Vá em **Firestore Database → Rules**
3. Copie todo o conteúdo do arquivo **`firestore.rules`** que está neste projeto
4. Cole na aba Rules do Firebase Console
5. Clique em **Publicar**

**O que essas rules fazem:**
- ✅ Permite qualquer pessoa **LER** a coleção `produtos` (cardápio público)
- ✅ **Bloqueia ESCRITA** para qualquer um (protege dados)
- ✅ Nega tudo por padrão (princípio: deny-first)

**Teste as rules antes de publicar:**
```
Rules Simulator → Teste leitura de /produtos/{id} (deve permitir ✅)
Rules Simulator → Teste escrita em /produtos/{id} (deve bloquear ❌)
```

---

### **Passo 2: Ativar App Check** ⭐⭐ (Mais Importante)

App Check valida que as requisições vêm da **sua aplicação legítima**, não de bots.

#### **2.1 Configurar App Check no Firebase Console**

1. Vá em **Firebase Console**
2. No menu esquerdo: **Criar → App Check**
3. Selecione seu aplicativo web
4. Escolha **reCAPTCHA v3** (melhor para web)
5. Clique em **Ativar App Check**

#### **2.2 Integrar App Check no Código**

Adicione este código no `index.html` **ANTES de inicializar o Firebase**:

```javascript
import { getApps, initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { initializeAppCheck, ReCaptchaV3Provider } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app-check.js';

// Inicializa App Check ANTES de tudo
if (!getApps().length || !getApps()[0].name) {
  const app = initializeApp(firebaseConfig);
  
  initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider('YOUR_RECAPTCHA_KEY'),
    isTokenAutoRefreshEnabled: true
  });
}
```

**Onde encontrar `YOUR_RECAPTCHA_KEY`:**
- Firebase Console → App Check → Detalhes de configuração → copie **Public key**

#### **2.3 Atualizar as Rules para Exigir App Check**

Modifique `firestore.rules`:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    match /produtos/{productId} {
      allow read: if request.auth.tokenId != null;  // requer App Check
      allow write: if false;
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 🎯 Melhores Práticas de Segurança

### **Nunca exponha:**
- ❌ Chaves de serviço (`serviceAccountKey.json`) — use **apenas no servidor**
- ❌ Senhas ou tokens de admin no `localStorage`
- ❌ Dados sensíveis sem validar usuário

### **Sempre implemente:**
- ✅ **Security Rules** restritas
- ✅ **App Check** em produção
- ✅ **HTTPS obrigatório** (Firebase Hosting faz isso)
- ✅ **Validação de entrada** (mesmo com rules, valide no frontend)
- ✅ **Rate limiting** (considere Cloud Functions)

### **Para Produção:**
- Hospede em **Firebase Hosting** (HTTPS automático)
- Configure **Custom Domain** com seu domínio
- Monitore custos em **Firebase Console → Quotas**
- Ative **Audit Logging** para rastrear acessos

---

## 🚀 Deploy Seguro

### **Opção 1: Firebase Hosting** (Recomendado)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy --only hosting
```

### **Opção 2: Vercel/Netlify**

```bash
npm run build
# Depois fazer upload da pasta /dist
```

**⚠️ Em ambos os casos:**
- Sempre use **HTTPS**
- Configure **headers de segurança**:
  ```
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'
  ```

---

## ✅ Checklist de Segurança

**Antes de ir para produção:**

- [ ] Security Rules publicadas com `allow write: if false` para `produtos`
- [ ] App Check configurado (reCAPTCHA v3)
- [ ] Código contém import e inicialização de App Check
- [ ] Testei via **Rules Simulator**
- [ ] HTTPS está ativo (Firebase Hosting)
- [ ] Teste real: abra em 2 abas diferentes, confirma que ambas funcionam
- [ ] Monitore **Firestore → Quotas** para detectar abuso
- [ ] Configure alertas em **Firebase Console → Monitoramento**

---

## 🆘 Troubleshooting

### **"Permission denied" ao carregar cardápio**

**Causa:** Security Rules muito restritivas.

**Solução:**
```javascript
// Rules Simulator → teste read em /produtos/{id}
// Certifique-se que `allow read: if true;` está na rule
```

---

### **reCAPTCHA aparece toda hora (ou nunca aparece)**

**Solução:**
- Certifique que a chave pública está correta
- Aguarde 5-10min para ativar globalmente

---

### **Erro: "App Check provider not initialized"**

**Solução:**
```javascript
// Coloque initializeAppCheck ANTES de initializeApp
// Ordem importa!
```

---

## 📚 Referências

- [Firebase Security Rules Docs](https://firebase.google.com/docs/rules)
- [Firebase App Check](https://firebase.google.com/docs/app-check)
- [OWASP Security Checklist](https://owasp.org/www-community/attacks/Social_Engineering)

---

**Teve dúvida?** Me avise e ajudo!
