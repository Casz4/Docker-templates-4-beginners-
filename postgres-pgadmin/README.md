# PostgreSQL + pgAdmin Starter

A ready database connection PostgreSQL 16 and a web-UI interface pgAdmin 4 for a quick development start! Pretty cool, huh?

## How 2 launch

1. Make sure you got Docker Desktop running.
2. Copy `.env.example` to `.env` (or rename it) in this folder.
3. Open CMD or PowerShell for Windows, or Terminal for macOS, and type this:
   ```bash
   docker compose up -d
   ```
4. Open this: `http://localhost:5050`
   * **Email:** `admin@example.com`
   * **Password:** `admin`

## How to connect the database (inside pgAdmin)
* **Host name / address:** `db`
* **Port:** `5432`
* **Username:** `admin`
* **Password:** `supersecretpassword`

## If u might wanna stop, use this
```bash
docker compose down
```

I HOPE I HELPED U GUYS YAY :>
