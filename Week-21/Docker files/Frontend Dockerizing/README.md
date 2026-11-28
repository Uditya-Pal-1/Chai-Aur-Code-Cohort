# Frontend Dockerizing

A React + Vite frontend application packaged as a Docker image for deployment practice.

## Stack

- React 19
- Vite 8
- ESLint
- Node.js 22 Alpine image

## Project structure

```text
Frontend Dockerizing/
├── Dockerfile          # Node image that installs deps and runs Vite dev server
├── .dockerignore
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

The Vite development server normally runs on port `5173`.

## Build and run with Docker

From this folder:

```bash
docker build -t frontend-docker .
docker run -p 5173:5173 frontend-docker
```

The current Dockerfile runs `npm run dev`, so this container is intended for development/learning rather than a production-optimized static build.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
