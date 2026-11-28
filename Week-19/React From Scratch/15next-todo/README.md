# 15next-todo

A Next.js todo application backed by MongoDB through Mongoose, with API routes for creating, reading, updating, and deleting tasks.

## Stack

- Next.js 16
- React 19
- Tailwind CSS 4
- MongoDB
- Mongoose
- Axios
- ESLint

## Project structure

```text
15next-todo/
├── app/
│   ├── layout.js                  # Root layout
│   ├── page.js                    # Todo UI
│   ├── globals.css                # Global styles
│   └── api/
│       └── Todo/
│           ├── route.js           # GET all todos, POST create todo
│           └── [id]/route.js      # GET, PUT, DELETE one todo
├── libs/
│   └── mongodb.js                 # Cached Mongoose connection helper
├── models/
│   └── Todo.js                    # Todo Mongoose schema
├── services/
│   └── todoService.js             # Client API service layer
├── package.json
└── next.config.mjs
```

## Environment

Create a `.env` file with your MongoDB connection string:

```env
MONGODB_URL=mongodb://localhost:27017/next-todo
```

You can also use a MongoDB Atlas connection string.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/Todo` | Fetch all todos sorted by newest first |
| `POST` | `/api/Todo` | Create a todo with a required `title` |
| `GET` | `/api/Todo/:id` | Fetch one todo by ID |
| `PUT` | `/api/Todo/:id` | Update todo fields |
| `DELETE` | `/api/Todo/:id` | Delete a todo by ID |

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server after building |
| `npm run lint` | Run ESLint |

## Notes

This is a learning project. Review the update payload carefully: the API route references `isRecorded`, while the Mongoose schema defines `isRequired`; align the field name before relying on that update path.
