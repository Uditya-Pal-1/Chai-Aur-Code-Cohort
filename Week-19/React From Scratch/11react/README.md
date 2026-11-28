# 11react — Router, State, and Store Practice

A React + Vite exercise focused on TanStack Router navigation, Zustand state management, and shared application context.

## Stack

- React 19
- Vite 8
- TanStack Router
- Zustand
- ESLint

## Project structure

```text
11react/
├── index.html
├── package.json
├── vite.config.js
├── public/                         # Static assets
└── src/
    ├── main.jsx                    # Application entry point
    ├── App.jsx                     # App shell
    ├── routeTree.gen.ts            # Generated route tree
    ├── context/
    │   └── NotificationContext.jsx # Shared notification state
    ├── store/
    │   ├── cartStore.js            # Zustand cart store
    │   └── cartStorePersist.js     # Persisted cart store variant
    └── routes/
        ├── __root.jsx              # Root layout
        ├── index.jsx               # Home route
        ├── about.jsx               # About route
        ├── making-chai.jsx         # Practice/content route
        ├── Products.lazy.jsx       # Lazy-loaded products route
        ├── Product.$pid.jsx        # Dynamic product detail route
        └── app/
            ├── route.jsx           # Nested app layout
            └── dashboard.jsx       # Dashboard route
```

## Run locally

```bash
npm install
npm run dev
```

The Vite development server usually starts at `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Concepts practiced

- File-based routing with TanStack Router
- Dynamic route parameters such as `Product.$pid.jsx`
- Lazy-loaded routes
- Zustand stores for cart state
- Persisted client-side state
- React context for notifications
