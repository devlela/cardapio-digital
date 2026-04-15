# 🔐 Guia Passo a Passo: Ativar App Check com reCAPTCHA v3

> **Duração:** ~15 minutos | **Nível:** Intermediário

---

## O que é App Check?

App Check valida que as requisições vêm da **sua aplicação legítima**, não de bots ou hackers.

**Benefícios:**
- ✅ Bloqueia DDoS e abuso
- ✅ Reduz custos (filtra requisições inválidas)
- ✅ Protege dados sensíveis
- ✅ Funciona silenciosamente (sem incomodo para usuários)

---

## Passo 1: Configurar reCAPTCHA v3 no Google Cloud Console

### 1.1 Acessar reCAPTCHA Console

1. Vá para **[Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin)**
2. Clique em **"+" (Criar)**

### 1.2 Criar um novo Site

**Formulário:**

| Campo | Valor |
|-------|-------|
| **Label** | `Cardápio Digital` (ou o nome do seu restaurante) |
| **reCAPTCHA type** | ✅ **reCAPTCHA v3** |
| **Domains** | `localhost` (teste local)<br>`seu-dominio.com` (produção)<br>`seu-restaurante.firebaseapp.com` (Firebase Hosting) |

**Exemplo:**
```
Domains:
- localhost
- cardapio.com
- meu-projeto.web.app
```

**Termos de Serviço:**
- ✅ Aceitar

3. Clique em **Submit** → Criar

### 1.3 Copiar as Chaves

Após criar, você verá:

```
Site Key (Chave Pública):    6Lc1234567890abcdefgh...
Secret Key (Chave Privada): 6Lc1234567890abcdefgh...
```

**Atenção:**
- **Site Key (Pública):** Cole no cardápio (seguro)
- **Secret Key (Privada):** Guarde no servidor (NUNCA expose públicamente)

---

## Passo 2: Configurar App Check no Firebase Console

### 2.1 Acessar Firebase App Check

1. Vá para **[Firebase Console](https://console.firebase.google.com)**
2. Selecione seu projeto
3. No menu esquerdo, vá em **Criar → App Check**

### 2.2 Ativar App Check

1. Clique em **Começar**
2. Selecione seu **aplicativo web** na lista
3. Escolha **reCAPTCHA v3**
4. Cole a **Site Key (chave pública)** do passo anterior
5. Clique em **Ativar App Check**

**Status esperado:**
```
✅ App Check está ativo
```

---

## Passo 3: Atualizar as Security Rules

Isso já foi feito! Mas confirme que `firestore.rules` tem:

```javascript
match /produtos/{productId} {
  allow read: if request.auth.tokenId != null;
  allow write: if false;
}
```

**Como publicar:**

1. **Firebase Console → Firestore Database → Rules**
2. Copie seu `firestore.rules`
3. Cole na aba Rules
4. Clique em **Publicar**

---

## Passo 4: Configurar no Cardápio

### 4.1 Abrir a Modal de Configuração

1. Abra o cardápio no navegador
2. Clique em **⚙ Configurar** na barra de status

### 4.2 Preencher os Campos

**Todos obrigatórios exceto App Check:**

| Campo | Exemplo |
|-------|---------|
| API Key | `AIzaSyDWaE123456789...` |
| Auth Domain | `meu-projeto.firebaseapp.com` |
| Project ID | `meu-projeto` |
| Storage Bucket | `meu-projeto.appspot.com` |
| Messaging Sender ID | `123456789` |
| App ID | `1:123456789:web:abc123def456` |
| Número WhatsApp | `5511999999999` |
| **Chave Pública reCAPTCHA v3** | `6Lc1234567890abcdefgh...` ← Cole aqui! |

### 4.3 Salvar

1. Clique em **Salvar e Conectar**
2. A página recarrega
3. Verifique o status: **✅ Firebase conectado**

---

## Passo 5: Testar

### Teste 1: Rules Simulator (Firebase Console)

1. **Firebase Console → Firestore → Rules → Rules Simulator**
2. **Authentication:** deixe vazio
3. **Operation:** `read`
4. **Path:** `/produtos/1`
5. Clique em **Run**

**Esperado:** ✅ **Allow** (leitura de cardápio funciona)

---

### Teste 2: Funcional no Navegador

1. Abra o cardápio
2. Verifique se os produtos aparecem
3. Abra **DevTools → Console** (F12)
4. Procure por:
   - ✅ `"✅ App Check initialized com sucesso"` → App Check OK
   - ⚠ `"⚠ App Check não configurado"` → reCAPTCHA não ativado (esperado sem chave)

---

### Teste 3: Segurança

Para testar se as rules estão bloqueando escritas:

1. Abra **Firebase Console → Firestore**
2. Tente criar um documento em `/produtos` manualmente
3. **Esperado:** ❌ **Permissão negada** (write não permitida)

---

## Passo 6: Deploy para Produção

### Opção A: Firebase Hosting (Recomendado)

```bash
npm run build
firebase deploy --only hosting
```

**Adicione seus domínios ao reCAPTCHA:**
- `seu-projeto.web.app`
- `seu-dominio-customizado.com`

### Opção B: Vercel/Netlify

```bash
npm run build
# Fazer upload da pasta /dist
```

**Atualize reCAPTCHA com:**
- `seu-site.vercel.app`
- `seu-site.netlify.app`

---

## ✅ Checklist Final

- [ ] reCAPTCHA Site Key gerada
- [ ] App Check ativado no Firebase
- [ ] Security Rules publicadas
- [ ] Cardápio configurado com Site Key
- [ ] Teste de leitura passou ✅
- [ ] Teste de escrita bloqueado ❌
- [ ] DevTools mostra `"✅ App Check initialized"`
- [ ] Cardápio carrega produtos normalmente

---

## 🆘 Troubleshooting

### "Permission denied" ao carregar cardápio

**Causa:** App Check exigindo token, mas Site Key errada.

**Solução:**
```javascript
1. Verifique a Site Key (copie novamente do reCAPTCHA)
2. DevTools → Console → procure por erros de reCAPTCHA
3. Teste: limpe localStorage, recarregue
```

---

### reCAPTCHA nunca aparece visualmente

**Esperado!** reCAPTCHA v3 é silencioso (não mostra popup).

Você pode instruir os usuários a ativar JavaScript se o cardápio não carregar.

---

### "App Check initialization timed out"

**Causa:** Conexão lenta ou Site Key incorreta.

**Solução:**
```javascript
1. Aguarde 30 segundos (App Check tem timeout)
2. Se persistir, edite a config e tente outra Site Key
3. Verifique se o domínio está registrado no reCAPTCHA
```

---

### Funciona localmente em `localhost` mas não em produção

**Causa:** Domínio não adicionado ao reCAPTCHA.

**Solução:**
```
1. reCAPTCHA Admin → Seu site → Editar
2. Adicione o domínio de produção
3. Aguarde 5-10 minutos para propagar
4. Limpe cache do navegador (Ctrl+Shift+Del)
```

---

## 📚 Referências

- [Firebase App Check Docs](https://firebase.google.com/docs/app-check)
- [reCAPTCHA v3 Guide](https://developers.google.com/recaptcha/docs/v3)
- [Firebase Security Rules](https://firebase.google.com/docs/rules)

---

## 💡 Próximas Melhorias

Depois de App Check ativo:

1. **Implementar onSnapshot()** → Atualizações em tempo real
2. **Refatorar código** → Separar em módulos
3. **Adicionar busca** → Filter por nome ou categoria
4. **Notificações** → Toast melhorados

👉 Quer implementar a próxima melhoria?

---

**Teve dúvida?** Deixa suas questões! 🚀
