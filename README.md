# الحطاب الدمشقي Restaurant Website

A production-ready bilingual restaurant website for الحطاب الدمشقي / Al-Hattab Al-Dimashqi, built with React, Vite, Tailwind CSS, i18next, Framer Motion, React Hook Form, EmailJS, React QR Code, and React Helmet Async.

## Menu Extraction Note

The menu data in `src/data/menu.json` was transcribed from the provided low-resolution menu image on a best-effort basis. Clearly readable categories, item names, and prices were implemented; entries marked in descriptions as best effort should be checked against a sharper menu image before final client publication.

## Installation

```bash
npm install
npm run dev
```

## Build

```bash
npm run lint
npm run build
```

## EmailJS

Copy `.env.example` to `.env` and set:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The contact form validates locally and shows a configuration error if EmailJS credentials are not provided.

## Deployment

Deploy the project to Vercel, Netlify, Cloudflare Pages, or any static host. Build command: `npm run build`. Output directory: `dist`.
