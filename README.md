# Kritrim-ai Website

**Kritrim-ai** is a full-stack web application for an AI consulting firm that helps MSMEs and enterprises with affordable, low-risk AI Pilots and PoCs. The site showcases services, resources, and thought leadership content.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Tailwind CSS 4, TypeScript |
| Backend | Express 4, tRPC 11 |
| Database | MySQL/TiDB via Drizzle ORM |
| Auth | Manus OAuth |
| Hosting | Manus Platform (primary) |

## Project Structure

```
client/               → Frontend React application
  src/
    pages/            → Page components (Home, About, Resources, etc.)
    components/       → Reusable UI components
    lib/              → tRPC client, utilities
server/               → Backend Express + tRPC server
  routers.ts          → API procedures
  db.ts               → Database query helpers
drizzle/              → Database schema & migrations
shared/               → Shared types & constants
```

## Pages

The website includes the following pages:

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hero, service cards, client ribbon, and CTA |
| About | `/about` | Company story, team, mission, and contact information |
| Resources | `/resources` | Blog articles, whitepapers, case studies with search and filtering |
| Resource Detail | `/resources/:slug` | Individual article view with sharing and related content |
| Login | `/login` | Authentication page |

## Key Features

The application includes a responsive mobile layout with hamburger navigation, a scrolling client logo ribbon showcasing partnerships with Neuro Alert, Alcon, Relanto.io, and Locuz-SHI, GDPR-compliant cookie consent banner, Open Graph meta tags for social media previews, JSON-LD structured data for SEO, sticky WhatsApp FAB and back-to-top button, and interactive service cards with video walkthroughs.

## Local Development

```bash
# Install dependencies
pnpm install

# Set up environment variables (see .env.example)
cp .env.example .env

# Push database schema
pnpm db:push

# Start development server
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

## Environment Variables

The following environment variables are required for full functionality:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | MySQL/TiDB connection string |
| `JWT_SECRET` | Session cookie signing secret |
| `VITE_APP_ID` | Manus OAuth application ID |
| `OAUTH_SERVER_URL` | Manus OAuth backend base URL |
| `VITE_OAUTH_PORTAL_URL` | Manus login portal URL |
| `BUILT_IN_FORGE_API_URL` | Manus built-in APIs URL |
| `BUILT_IN_FORGE_API_KEY` | Bearer token for Manus APIs |

> **Note:** When hosted on Manus Platform, these variables are automatically injected. For external hosting, you will need to configure them manually.

## Deployment

**Primary (Manus Platform):** The site is deployed and hosted on Manus with built-in custom domain support. All environment variables, database, and OAuth are automatically configured.

**Backup (GitHub):** This repository serves as a code backup and IP archive. The frontend can be statically built for GitHub Pages, though server-dependent features (database, auth, tRPC APIs) require a full-stack hosting platform.

## License

Proprietary. All rights reserved by Kritrim-ai.
