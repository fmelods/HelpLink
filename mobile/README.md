# 📱 HelpLink – Aplicativo Mobile (React Native + Expo)

Sistema mobile da plataforma **HelpLink**, desenvolvido para facilitar doações entre usuários e instituições cadastradas.  
Projeto criado para a **FIAP – Global Solution 2025 (2º semestre)**.

---

## 🚀 Tecnologias Utilizadas

- **React Native (Expo)**
- **Expo Router / React Navigation**
- **TypeScript**
- **Axios (API Java Spring)**
- **Context API + AsyncStorage**
- **Firebase App Distribution**
- **EAS Build (Expo Application Services)**

---

## 📂 Estrutura do Projeto

```

src/
│
├── api/               # Comunicação com backend
├── assets/            # Ícones, logo, splash
├── components/        # Componentes reutilizáveis
├── models/            # Tipagens TS
├── navigation/        # Navegação principal
├── providers/         # SessionProvider
├── screens/           # Telas do app
├── services/          # Auth + Session
└── styles/            # Estilos separados por telas

````

---

## 🔗 Repositório Oficial

📦 GitHub:  
https://github.com/felipecvo-fiap-mad/2tdspw-gs-2-helplink

---

## 👥 Integrantes do Grupo

| Integrante | RM |
|-----------|---------|
| **Arthur Ramos** | RM558798 |
| **Felipe Melo** | RM556099 |
| **Robert Coimbra** | RM555881 |

---

## ▶️ Como Rodar o Projeto

### 1️⃣ Clonar o repositório
```bash
git clone https://github.com/felipecvo-fiap-mad/2tdspw-gs-2-helplink
cd 2tdspw-gs-2-helplink
````

### 2️⃣ Instalar dependências

```bash
npm install
```

### 3️⃣ Rodar o Expo

```bash
npx expo start
```

---

## 🔐 Autenticação e Sessão

Gerenciada com:

* **Context API**
* **AsyncStorage**
* **SessionProvider.tsx**
* Interceptadores Axios para enviar JWT automaticamente.

---

## 🔗 Comunicação com a API Java (Spring Boot)

Base URL usada:

```
https://helplink-java.onrender.com/api
```

Endpoints consumidos:

* `/usuarios/login`
* `/usuarios/cadastro`
* `/doacoes`
* `/instituicoes`
* `/itens`

---

## 📦 Build com EAS

### Login

```bash
eas login
```

### Inicializar

```bash
eas init
```

### Criar APK

```bash
eas build -p android --profile production
```

---

## 🔥 Firebase App Distribution

1. Criar projeto Firebase
2. Registrar app Android com:

   ```
   com.helplink.app
   ```
3. Baixar `google-services.json`
4. Colocar na raiz do projeto Expo
5. Distribuir build:

```bash
firebase appdistribution:distribute caminho/app.apk
```

---

## 🖼️ Branding

Imagens em `assets/`:

```
icon.png
splash.png
logo.png
```

Configurado em `app.config.js`.

---

## 📱 Telas Implementadas

* Login
* Cadastro
* Home
* Sobre Nós
* Listagem de Itens
* Seleção de Instituição
* Doar (Criar Doação)
* Histórico de Doações
* Perfil do Usuário
* Logout

---

## 🛠️ Scripts Importantes

```bash
npm start        # iniciar app
npm run android  # abrir no Android
eas build        # gerar build
expo start -c    # limpar cache
```

---

## ✔️ Destaques Técnicos

* Validações avançadas de formulário
* Tratamento completo de erros (HTTP, sessão expirada, backend offline)
* Modais e loading global
* Histórico filtrado por usuário autenticado
* Context API com persistência de sessão
* Navegação com headers customizados

---

## 📝 Licença

Projeto acadêmico – FIAP 2025.

---

## 💚 Desenvolvido pelos alunos do 2TDSPW – FIAP 💚