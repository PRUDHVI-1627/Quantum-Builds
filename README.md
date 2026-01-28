# PC Builder

An interactive PC building assistant built with **React**, **Vite**, and **Tailwind CSS v4**. It provides a modern UI for browsing parts, assembling a build, and seeing compatibility/summary information in real-time.

---

## Tech stack

- **Frontend**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: `lucide-react`
- **Linting**: ESLint (React, React Hooks, React Refresh)

---

## Getting started

### Prerequisites

- **Node.js**: Recommended LTS (Node 20 or 22).  
- **npm**: Comes with Node.

Check your versions:

```bash
node -v
npm -v
```

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

By default Vite serves the app at:

- **Local**: `http://localhost:5173/`

### 3. Build for production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## Project structure

Key files and folders:

- `index.html` – HTML entry file.
- `src/main.jsx` – React entry; mounts the app to `#root`.
- `src/App.jsx` – Main PC Builder application UI.
- `src/index.css` – Global styles and Tailwind entry point.
- `vite.config.js` – Vite configuration with React + Tailwind plugins.

---

## Available npm scripts

- `npm run dev` – Start the Vite dev server.
- `npm run build` – Create a production build.
- `npm run preview` – Preview the production build locally.
- `npm run lint` – Run ESLint on the project.

---

## Notes

- If the dev server fails to start because of port or permission issues, try stopping other dev servers using the same port or changing the port with `npm run dev -- --port 5174`.
- If you change Node versions, re-run `npm install` to rebuild native dependencies like `esbuild`.
