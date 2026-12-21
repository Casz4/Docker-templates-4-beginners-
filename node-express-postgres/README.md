# Node.js (Express) + PostgreSQL Starter

A minimal, beginner-friendly starter template with an Express API connected to a PostgreSQL 16 database. The app waits for the database to be healthy before starting, and both services include healthchecks.

## What's inside

| Service | Image / Build | Port |
| --- | --- | --- |
| `app` | Node.js 22 (Alpine) + Express | `3000` |
| `db` | PostgreSQL 16 (Alpine) | `5432` |

## Start

```bash
cd node-express-postgres
cp .env.example .env   # optional: edit credentials in .env
docker compose up --build -d
```

## Access

- API root: http://localhost:3000
- Health check (includes database status): http://localhost:3000/health
- Example DB query: http://localhost:3000/api/time
- PostgreSQL: `localhost:5432` (credentials from your `.env`, defaults `app_user` / `app_password` / `app_db`)

## Stop

```bash
docker compose down        # stop containers, keep database data
docker compose down -v     # stop and delete the database volume
```

## Notes

- Database data persists in the `postgres-data` Docker volume.
- Never commit your real `.env` file — only `.env.example` belongs in git.
- Change the default password before using this anywhere beyond local development.
