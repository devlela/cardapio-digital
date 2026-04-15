# 🚀 Ativar App Check — 3 Passos (5 minutos)

## Status Atual

✅ **Security Rules publicadas** — Firestore está protegido  
⏳ **App Check** — Falta ativar (você vai fazer agora)

---

## Passo 1: Criar reCAPTCHA v3 (2 min)

1. Vá para: https://www.google.com/recaptcha/admin/
2. Clique em **"+"** (Criar novo)
3. Preencha:
   - **Label:** `Cardápio Digital`
   - **reCAPTCHA Type:** ✅ `reCAPTCHA v3`
   - **Domains:** 
     ```
     localhost
     projeto-card-4c6ad.web.app
     ```
4. Clique em **Submit**

### 🔑 Copie Isto:
**Site Key (Pública):** `6Lc.........` ← Cole no cardápio

---

## Passo 2: Ativar App Check no Firebase (2 min)

1. Vá para: https://console.firebase.google.com/project/projeto-card-4c6ad/firestore/appscheck
2. Clique em **Começar**
3. Selecione **Web App**
4. Escolha **reCAPTCHA v3**
5. Cole a **Site Key** do passo anterior
6. Clique em **Ativar App Check**

---

## Passo 3: Configurar no Cardápio (1 min)

1. Abra http://localhost:5173/
2. Clique em **⚙ Configurar**
3. Preencha:
   - API Key: `AIzaSy...` (já está)
   - Auth Domain: `projeto-card-4c6ad.firebaseapp.com`
   - Project ID: `projeto-card-4c6ad`
   - Storage Bucket: `projeto-card-4c6ad.appspot.com`
   - Messaging Sender ID: ` 396576924608`
   - App ID: `1:396576924608:web:...` (cole do Firebase Console)
   - **Chave Pública reCAPTCHA v3:** `6Lc...` ← Cole a Site Key aqui
4. Clique em **Salvar e Conectar**

**Resultado esperado:** ✅ `Firebase conectado`

---

## ✅ Pronto!

Agora seu cardápio tem:
- ✅ Security Rules (escrita bloqueada)
- ✅ App Check (proteger contra bots)
- ✅ Firestore criado e ativo

---

## 📊 Informações do Seu Projeto

```
Project ID: projeto-card-4c6ad
Project Number: 396576924608
Console: https://console.firebase.google.com/project/projeto-card-4c6ad/overview
App Check: https://console.firebase.google.com/project/projeto-card-4c6ad/firestore/appscheck
```

---

## ❓ Precisa de Ajuda?

Se tiver dúvida, volte ao **[APP_CHECK_SETUP.md](./APP_CHECK_SETUP.md)**

---

**Depois de ativar, você pode:**
1. Adicionar produtos no Firestore
2. O cardápio carregará automaticamente
3. Tudo protegido contra bots e hacking

🚀 Boa sorte!
