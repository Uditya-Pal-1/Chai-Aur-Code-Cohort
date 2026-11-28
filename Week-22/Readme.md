<div align="center">

# Week 22 — Authentication, OAuth, GenAI, and Frontend Experiments

**JWT Auth · OAuth 2.0 · OpenID Connect · MongoDB · OpenAI · LangChain · Qdrant · Trello UI**

This week combines backend authentication practice, Google OAuth/OpenID Connect, a small Trello-style drag-and-drop UI, and JavaScript-based generative AI/RAG experiments.

<img src="Assets/week-22%20pose%20image.jpeg" alt="Week 22 pose image" width="900" />

</div>

---

## Projects

| Folder | Focus |
| --- | --- |
| [`Backend Part 1`](Backend%20Part%201) | Email/password auth with MongoDB, JWT access/refresh tokens, verification email, protected profile route |
| [`Backend Part 2`](Backend%20Part%202) | A simplified auth variant using a single JWT cookie and protected profile route |
| [`Backend Auth Part 2`](Backend%20Auth%20Part%202) | Google OAuth 2.0 / OpenID Connect login, JWKS token verification, profile route |
| [`Trello Clone`](Trello%20Clone) | Static HTML/CSS/JS Trello-style board with draggable task cards |
| [`js-genAI`](js-genAI) | OpenAI chat example plus a LangChain/Qdrant RAG experiment |

## Backend Part 1

Express + Mongoose API for user registration, email verification, login, profile access, and logout.

### Endpoints

Base path: `/api/v1/users`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/register` | Create a user and send a verification email |
| `GET` | `/verify/:token` | Verify the email token |
| `POST` | `/login` | Login and set access/refresh token cookies |
| `GET` | `/get-profile` | Return the authenticated user profile |
| `POST` | `/logout` | Clear auth cookies and invalidate stored refresh token |

### Setup

```bash
cd "Backend Part 1"
npm install
# create .env with MongoDB, JWT, email, and server settings
npm run dev
```

Required environment values include MongoDB URI, JWT secrets/expiry, email credentials, and server port settings. Passwords are hashed with `bcryptjs`, verification tokens expire after 10 minutes, and login issues both access and refresh JWT cookies.

## Backend Part 2

This folder contains a simplified version of the same auth flow. It uses one JWT cookie (`jwtToken`) instead of the access/refresh token pair used in Part 1.

```bash
cd "Backend Part 2"
npm install
npm run dev
```

Endpoints are the same as Part 1 under `/api/v1/users`.

## Backend Auth Part 2 — Google OAuth

Express API that implements Google OAuth 2.0 with OpenID Connect. It redirects users to Google, exchanges the authorization code, verifies the Google ID token through JWKS, creates or updates a MongoDB user, and issues an application JWT cookie.

### Endpoints

Base path: `/auth`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/google` | Start Google OAuth login |
| `GET` | `/google/callback` | Handle OAuth callback and create a session |
| `GET` | `/profile` | Return the authenticated user profile |
| `GET` | `/logout` | Clear the access-token cookie |

### Setup

```bash
cd "Backend Auth Part 2"
npm install
cp .env.sample .env
npm run dev
```

Fill `.env` with Google OAuth credentials, MongoDB URI, JWT secret, and Google JWKS URL. The app runs on `PORT` or `5000` by default.

## Trello Clone

A dependency-free static Trello-style board. `index.html` defines the columns and inputs, `style.css` provides the board/card styling, and `script.js` creates draggable task cards from user input.

Open `Trello Clone/index.html` directly in a browser, or serve the folder with a static server.

## js-genAI

JavaScript experiments using OpenAI and LangChain.

- `ai.js` calls the OpenAI chat completions API with a small system prompt.
- `rag/index.js` loads `rag/Readme.pdf`, generates embeddings, and adds documents to a Qdrant collection.
- `rag/retrival.js` retrieves relevant PDF chunks and asks OpenAI a question using the retrieved context.
- `docker-compose.yml` can be used to run Qdrant locally.

```bash
cd js-genAI
npm install
npm run dev
```

Set `OPENAI_API_KEY` in `.env` before running the AI scripts. The RAG scripts can be run with `npm run rag:index` to index `rag/readme.pdf` into Qdrant and `npm run rag:retrieve` to ask a question against the indexed context. Start Qdrant with `docker compose up qdrant` from `js-genAI` first.

<div align="center">

For contribution guidelines, see the repository's [CONTRIBUTING.md](../CONTRIBUTING.md). For licensing details, see the [LICENSE](../LICENSE).

</div>
