# FullStack Dockerization — Frontend

A React + Vite frontend configured for a containerized full-stack deployment exercise.

## Stack

- React 19
- Vite 8
- ESLint
- Multi-stage Docker build
- Nginx Alpine for serving the production build

## Project structure

```text
frontend/
├── Dockerfile          # Build stage with Node, then Nginx serving stage
├── index.html
├── package.json
├── vite.config.js
├── public/             # Static assets
└── src/                # React application source
```

## Run locally without Docker

```bash
npm install
npm run dev
```

For a production-style local preview:

```bash
npm run build
npm run preview
```

## Docker build

From this `frontend` folder:

```bash
docker build -t fullstack-frontend .
docker run -p 80:80 fullstack-frontend
```

The Dockerfile builds the Vite app in a Node stage, copies `dist/` into an Nginx image, and serves the static files on port `80`.

> Note: the Dockerfile currently contains `ngnix` in the startup command. Correct it to `nginx` before relying on the container.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
