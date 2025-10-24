# Next.js Login-only Frontend (Dockerized)

A minimal Next.js (App Router + TypeScript + Tailwind) project with a single **/login** page.
Ready for **Docker** in both development and production.

## Quick Start (Dev)

```bash
docker compose up --build
# then open http://localhost:3000
```

Hot-reload is enabled. If file change detection is flaky on your OS, we set polling envs in compose.

## Production Image

```bash
docker build -t next-login:prod .
docker run -p 3000:3000 next-login:prod
```

## Node Version

This template targets **Node >= 20.9.0** (Next.js 15 requirement).
