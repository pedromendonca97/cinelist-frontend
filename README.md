## 👨‍💻 Autor

Desenvolvido por Pedro Mendonça

# 🎬 Cinelist

Aplicação frontend do **Cinelist**, desenvolvida em **Next.js**, que consome a API própria para exibir filmes, detalhes, elenco, trailers e gerenciar favoritos por usuário.

Design feito com auxílio IA (v0 by Vercel)

---

## 🚀 Tecnologias utilizadas

- Next.js (App Router)
- React
- Tailwind CSS
- Axios
- Context API
- TMDB Images

---

## 📁 Funcionalidades

- Autenticação de usuários
- Proteção de rotas
- Listagem de filmes populares
- Busca de filmes com debounce
- Filtro por gêneros (checkbox)
- Página de detalhes do filme
- Exibição de elenco e trailer
- Sistema de favoritos
- Navbar dinâmica baseada na autenticação

---

## 🧭 Navegação

- "/login" — Login
- "/register" — Cadastro
- "/movies" — Lista de filmes
- "/movies/:id" — Detalhes do filme
- "/favorites" — Filmes favoritos
- "/profile" — Perfil do usuário

---

## 🔐 Autenticação

- Autenticação feita via **JWT**
- Token salvo no "localStorage"
- Contexto global com "AuthContext"
- Navbar reage ao estado do usuário:
  - Exibe **Olá, {nome do usuário}**
  - Exibe botão de logout
  - Esconde navbar nas telas de login/cadastro

---

## ▶️ Como rodar o projeto

### Instalar dependências
npm install

### Rodar em desenvolvimento
npm run dev
