# AuRevia Showcase App

A small React + Vite storefront demo. Shoppers can browse products, search and filter the catalog, and add items to a cart. An admin screen can add, edit, and delete products against a local JSON API.

This repository is a learning/showcase project. It is a frontend demo, not a production shop.

## Live demo

[https://react-personal-projects-showcase-ap.vercel.app/](https://react-personal-projects-showcase-ap.vercel.app/)

The deployed frontend still needs a product API. Product requests currently go to `http://localhost:3001/products`, so catalog and admin data load only when that local API is running.

## Features

### Shop

- Landing page with navigation to the shop and admin screens
- Product listing from a JSON API
- Search by product name
- Category filter and price filters
- Product cards with image fallbacks
- Shopping cart with quantity controls, remove, and clear
- Light/dark theme toggle

### Admin (demo only)

- Client-side admin login screen
- Add, edit, and delete products
- Search and admin-oriented filters

### Technical

- React single-page app with React Router
- Vite build tooling
- Component tests with Vitest and Testing Library
- ESLint
- Local product data in `db.json`

## Honest status

- There is **no backend authentication**. The admin login is a **demo-only client-side check**. It is not real security.
- The demo password is public and shown on the login screen. Anyone can open `/admin` in the browser tools or skip the form.
- Product create/update/delete calls go directly from the browser to `http://localhost:3001`. There is no server-side authorization.
- Cart and admin session state live in React memory and reset on refresh.
- Tailwind CSS is not used. Styling is plain CSS.
- `json-server` is a local development API for `db.json`. It is not a production backend.

A previous version stored an admin password in a committed `.env` file as `VITE_ADMIN_PASSWORD`. Vite inlines `VITE_` variables into client JavaScript, so that value was never a secret. `.env` is no longer tracked. The old password remains in git history and is compromised. If it was reused anywhere else, change it there. History rewrite is optional and requires owner approval; see `docs/SECURITY-REMEDIATION.md`.

## Tech stack

- React
- React Router
- Vite
- Vitest
- JSON Server (local development API)
- CSS

## Project structure

```text
.
├── db.json                 # Local product data
├── public/                 # Static assets
├── src/
│   ├── components/         # UI components, including admin login
│   ├── pages/              # Shop and admin pages
│   ├── hooks/              # Shared hooks
│   ├── App.jsx             # Routes, cart state, theme, admin demo gate
│   └── main.jsx
├── tests/                  # Vitest component tests
├── .env.example            # Placeholder env file; no secrets required
├── package.json
└── vite.config.js
```

## Setup

1. Clone the repository and open the project folder.
2. Install dependencies:

```bash
npm install
```

3. Copy the example env file if you want a local `.env`. The app does not need secrets to run:

```bash
cp .env.example .env
```

Do not commit `.env`.

## Run the app

Start the local product API in one terminal:

```bash
npm run server
```

The API listens on [http://localhost:3001/](http://localhost:3001/). Products are available at `GET /products`.

Start the frontend in another terminal:

```bash
npm run dev
```

The app runs on [http://localhost:5173/](http://localhost:5173/).

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # ESLint
npm test          # Vitest, single run
npm run test:watch
```

## Admin demo login

Open `/admin`. The login form is a demo gate only.

- Demo password: `demo`
- This check runs entirely in the browser
- It does not protect product data

## Tests

```bash
npm test
```

Tests cover the landing page, shop search UI, product cards, admin product actions, the demo admin login, and the admin portal fetch.

## Security notes

- Do not put passwords or API keys in `VITE_` variables. Vite bundles those values into client JavaScript.
- Keep real secrets out of git. Use `.env` locally and commit only `.env.example`.
- A client-only admin password cannot protect this app. Real authentication needs a backend.
- The previously committed admin credential remains in git history and must be treated as exposed. Follow `docs/SECURITY-REMEDIATION.md`. History rewrite is not part of this change and needs owner approval.

## License

This project is for educational and learning purposes.
