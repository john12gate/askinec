# ASKINEC (React)

This project converts the provided static HTML screens into a React application with routing:

- `/` — Landing / Search page
- `/chat` — Chat response page

## Run locally

1. Install Node.js 18+.
2. In this folder:

```bash
npm install
npm run dev
```

Vite will print a local URL (default `http://localhost:5173`).

## Notes

- The UI is intentionally kept dependency-free (no Bootstrap required). All icons are inline SVG.
- The chat flow is a front-end demo: `Search` appends a user message, shows a short "Searching..." state, then renders a placeholder answer and exposes the sources panel.
