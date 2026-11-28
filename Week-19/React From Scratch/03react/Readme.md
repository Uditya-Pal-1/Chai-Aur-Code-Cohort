# 03react — JavaScript/React Tooling Practice

A minimal practice folder for experimenting with JavaScript setup, ESLint, and Prettier before moving into React-specific work.

## Stack

- HTML
- Vanilla JavaScript
- ESLint
- Prettier
- React ESLint plugin (configured for upcoming React practice)

## Project structure

```text
03react/
├── index.html          # Browser entry page
├── script.js           # JavaScript practice code
├── eslint.config.mjs   # ESLint configuration
├── .prettierrc         # Prettier configuration
├── .prettierignore
└── package.json
```

## Commands

```bash
npm install
npm run format
```

`npm run format` runs Prettier across the supported source file types.

> Note: `package.json` currently defines `npm run dev` as `node index.js`, but this folder does not contain an `index.js` file. For browser practice, open `index.html` directly or update the script to point to the correct entry file.

## Purpose

This exercise focuses on developer tooling and code consistency: formatting files automatically, configuring lint rules, and preparing a clean base before adding React components.
