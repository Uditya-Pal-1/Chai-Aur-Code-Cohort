# React Practice

A small React playground built with Vite for practicing React components, state, and hot module replacement.

## Stack

- React 19
- Vite 8
- ESLint

## Project structure

```text
React Practice/
├── index.html
├── package.json
├── vite.config.js
├── public/                 # Static assets
└── src/
    ├── App.jsx             # Main React component
    ├── App.css             # Component styles
    ├── index.css           # Global styles
    ├── main.jsx            # React entry point
    └── assets/             # Images and icons
```

## Run locally

```bash
npm install
npm run dev
```

The development server usually starts at `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

This folder is intended as a lightweight sandbox for experimenting with React rather than a full production application.
