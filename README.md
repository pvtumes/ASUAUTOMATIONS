# ASU Automations

Web application and digital product & service catalog for **ASU Automations** (Chinchwad, Pimpri-Chinchwad, Maharashtra, India) — an independent CNC & VMC machine spare-parts supplier and repair & maintenance solutions provider.

## Tech Stack

- React + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM
- Framer Motion
- Lucide React
- React Hook Form + Zod

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Configuration

- Company details, contact numbers, operating hours, and Web3Forms relay settings are managed in `src/data/company.js` (or via `VITE_WEB3FORMS_ACCESS_KEY` in `.env` — see `.env.example`).
- Product categories and catalog items live in `src/data/categories.js` and `src/data/products.js`.
