# Professional Portfolio

My personal portfolio website, presenting my background,
software engineering projects, technical stack, and
professional experience.

**Live website:** [hereisben.dev](https://www.hereisben.dev/)

## Features

- Responsive professional portfolio.
- Featured projects and dedicated All Projects page.
- Project demos and source code links.
- Education and professional experience timeline.
- Interactive technology visualization.
- Contact form with client-side and server-side validation.
- Email delivery through Resend.
- Redis-backed contact form rate limiting.
- Authenticated Redis health monitoring.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | Next.js, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Email | Resend |
| Data and Rate Limiting | Upstash Redis |
| Deployment | Vercel |

## Getting Started

Install dependencies:

```bash
npm ci
```

Configure the required environment variables in
a local `.env.local` file:

```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CRON_SECRET=
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Project Structure

```text
src/
  app/          Next.js routes and API endpoints
  components/   Reusable UI components
  config/       Project data and contact validation
  sections/     Portfolio page sections
public/         Static assets
```

## Deployment

The portfolio is deployed on Vercel, with a scheduled
Redis health check and server-side contact integration.

## Author

**Ben Nguyen** — Software Engineer

[GitHub](https://github.com/hereisben) |
[LinkedIn](https://linkedin.com/in/here-is-ben) |
[Portfolio](https://www.hereisben.dev/)
