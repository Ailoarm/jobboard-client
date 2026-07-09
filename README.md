# JobBoard Client

Frontend for a job board platform, built with **Next.js 16** (App Router), **TypeScript**, and **Tailwind CSS**. Server Components for public/SEO pages, Client Components for interactive dashboards.

> Frontend half of a decoupled full-stack project. Backend repo: **[jobboard-api](https://github.com/Ailoarm/jobboard-api)** (Laravel 11 REST API).

**Live App:** [jobboard.ailoa.my.id](https://jobboard.ailoa.my.id)

---

## Architecture

Frontend and backend deploy independently. Next.js is hosted on **Vercel** (edge CDN, auto-deploy on push); it talks to a Laravel API running on a home server exposed via **Cloudflare Tunnel**.

```mermaid
flowchart LR
    U[Browser] -->|HTTPS| V[Next.js on Vercel]
    V -->|REST / Bearer token| CF[Cloudflare Edge]
    CF -->|Cloudflare Tunnel| HS[Home Server]
    HS --> L[Laravel 11 API]
    L --> DB[(MySQL)]
```

**Rendering strategy**
- **Server Components** — home, job list, job detail: data fetched server-side for SEO and fast first paint.
- **Client Components** — auth forms, dashboards, filters: need state, `useSearchParams`, or file upload.
- **Middleware** — `middleware.ts` reads an auth cookie server-side to redirect before render.

---

## Tech Stack

| Concern | Tech |
|---------|------|
| Framework | Next.js 16 (App Router), React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| State | Zustand (`persist`) |
| Forms | React Hook Form + Zod |
| HTTP | Axios (interceptors for Bearer token) |
| Deploy | Vercel |

---

## Features

- **Auth** — register (employer/jobseeker), login, logout; token stored in both `localStorage` (for Axios) and cookie (for middleware).
- **Public** — browse published jobs with search, filters (type/category/location), and URL-based pagination; job detail pages.
- **Jobseeker** — apply with CV upload, dashboard with application history + status, editable profile.
- **Employer** — dashboard with stats, create/edit/delete jobs, view applicants and update their status.

Key routes, auth flow, and Next.js 16 breaking-change notes: **[FRONTEND_NOTES.md](FRONTEND_NOTES.md)**.

---

## Local Setup

```bash
npm install
echo "NEXT_PUBLIC_API_URL=http://localhost:8000/api" > .env.local
npm run dev                   # http://localhost:3000
```

Backend must be running (see [jobboard-api](https://github.com/Ailoarm/jobboard-api)).

### Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Base URL of the Laravel API (e.g. `https://jobboard-api.ailoa.my.id/api`) |

### Demo Accounts

| Email | Password | Role |
|-------|----------|------|
| employer@demo.com | password | Employer |
| jobseeker@demo.com | password | Jobseeker |
