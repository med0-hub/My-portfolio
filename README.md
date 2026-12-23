# Mohamed Belarabi Portfolio

A responsive full-stack portfolio for Mohamed Belarabi, built with React, TypeScript, Tailwind CSS, Express, Prisma, and PostgreSQL.

## Features

- Responsive single-page portfolio with the supplied profile portrait
- Generated pixel logo, favicon, digital globe, project illustrations, and process graphics
- Honest portfolio content sourced from `portfolio-assets/personal-info.md`
- Express contact endpoint with Zod validation and rate limiting
- Optional PostgreSQL persistence through Prisma
- Optional SMTP email delivery
- Development-mode contact behavior with clear user feedback

## Structure

```text
frontend/
  public/images/profile.png
  src/
    App.tsx
    main.tsx
    styles.css
backend/
  prisma/
  src/
    config/
    routes/
    services/
    validators/
portfolio-assets/
  personal-info.md
  profile.png
```

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- PostgreSQL 14 or newer (optional for development; required for persistence)
- SMTP provider credentials (optional)

## Installation

```bash
npm install
npm run prisma:generate
cp .env.example .env
npm run dev
```

The frontend is served at `http://localhost:5173` and the backend at `http://localhost:4000`.

## Environment variables

Create a root `.env` and configure:

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Frontend API URL |
| `PORT` | Express API port |
| `DATABASE_URL` | PostgreSQL connection string |
| `FRONTEND_URL` | Allowed frontend origin |
| `SMTP_HOST` | Optional SMTP server |
| `SMTP_PORT` | SMTP server port |
| `SMTP_SECURE` | `true` for implicit TLS |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password |
| `CONTACT_FROM` | Sender address |
| `CONTACT_TO` | Recipient address |

The contact endpoint does not claim email delivery unless SMTP is fully configured. If PostgreSQL is also configured, submissions are stored in `ContactSubmission`.

## Database setup

Create a PostgreSQL database and set `DATABASE_URL`, then run:

```bash
npm run prisma:generate
npm run prisma:migrate
```

Example connection URL:

```text
postgresql://portfolio:portfolio@localhost:5432/portfolio
```

## Commands

```bash
npm run dev       # Start frontend and backend
npm run build     # Production builds
npm run lint      # TypeScript validation
npm test          # Backend tests
```

## Portrait

The supplied portrait is stored at `frontend/public/images/profile.png`. Replace this file with a new portrait only if you choose to update the photo; the repository does not alter facial features.

## Deployment

Build the frontend with `npm run build -w frontend` and deploy `frontend/dist` to a static host. Deploy `backend/dist` with Node after running `npm run prisma:generate -w backend`. Set production environment variables in the deployment platform, configure PostgreSQL and SMTP, and set `VITE_API_URL` to the public API origin before building the frontend.
