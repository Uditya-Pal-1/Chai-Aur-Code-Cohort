# Next App

A Next.js practice application for exploring App Router pages, route groups, and API routes.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- JavaScript

## Project structure

```text
next-app/
├── app/
│   ├── layout.js                  # Root layout
│   ├── page.js                    # Home page
│   ├── globals.css                # Global styles
│   ├── favicon.ico
│   ├── (auth)/
│   │   ├── signin/page.jsx        # Sign-in page route group
│   │   └── signup/page.jsx        # Sign-up page route group
│   ├── about/page.jsx             # About page
│   └── api/
│       └── test/route.js          # Example API route
├── package.json
└── next.config.mjs
```

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server after building |

## Notes

- `(auth)` is a route group, so it organizes auth pages without adding `/auth` to the URL.
- `app/api/test/route.js` demonstrates a Next.js API route handler.
- This project uses the App Router file structure under `app/`.
