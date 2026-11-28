# Frontend Production Practice

A React + Vite frontend project focused on production-style API integration. The app shell is still based on the Vite starter UI, while `src/api/` contains the more important pieces: a configured Axios instance, token interceptors, and service modules for auth and project endpoints.

## Stack

- React 19
- Vite 8
- Axios
- ESLint

## Project structure

```text
frontend-prod/
├── index.html
├── package.json
├── vite.config.js
├── public/                  # Static assets
└── src/
    ├── api/
    │   ├── axios.js         # Axios instance, auth headers, refresh-token handling
    │   ├── authService.js   # Register, login, logout, current-user calls
    │   └── project.js       # Project list/detail/create calls
    ├── utils/
    │   └── constants.js     # localStorage token keys
    ├── App.jsx              # Main app component
    └── main.jsx             # React entry point
```

## Environment

The API client reads `VITE_API_URL` and falls back to a local backend URL:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

Create a `.env` file in this folder if you need a different API base URL.

## Run locally

```bash
npm install
npm run dev
```

The Vite dev server usually starts at `http://localhost:5173`.

## Build and preview

```bash
npm run build
npm run preview
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API service overview

- `authService.register(userData)` → `POST /auth/register`
- `authService.login(credentials)` → `POST /auth/login`
- `authService.logout()` → `POST /auth/logout`
- `authService.getCurrentUser()` → `POST /auth/current-user`
- `projectService.getProjects()` → `GET /projects`
- `projectService.getProjectById(id)` → `GET /projects/:id`
- `projectService.createProject(data)` → `POST /projects`

The Axios instance attaches the stored access token as a bearer token and attempts a refresh-token flow when it receives a `401` response.
