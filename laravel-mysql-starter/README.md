# Laravel + MySQL Starter

Run Laravel 12 locally with PHP 8.4 FPM, Nginx and MySQL 8.4.
You only need Docker with Compose. Run all commands from this folder.

## First setup

1. Copy `.env.example` to `.env` and replace both sample passwords before
   starting MySQL. Use `Copy-Item .env.example .env` in PowerShell or
   `cp .env.example .env` on macOS and Linux.
2. On Linux, if your user or group ID differs from 1000, set `LOCAL_UID`
   and `LOCAL_GID` in `.env` to the values of `id -u` and `id -g`.
3. Create an empty source folder and install Laravel once. Composer runs
   inside the PHP container and generates the application key.

   ```bash
   mkdir src
   docker compose build
   docker compose run --rm app composer create-project laravel/laravel . "12.*"
   ```

## Start and migrate

```bash
docker compose up -d
docker compose exec app php artisan migrate
```

Open [http://localhost:8081](http://localhost:8081) and edit your app in
`src/`. Laravel may already have run the initial migrations during setup.
Use `docker compose exec app php artisan migrate:status` to check them.

Compose passes the database settings from this folder's `.env` to Laravel,
overriding the database defaults in `src/.env`. MySQL is available to PHP
at `db:3306` inside Docker. Its credentials are initialized on first start.

## Stop and restart

```bash
docker compose down
```

Your code stays in `src/` and MySQL keeps its data in a named volume.
Run `docker compose up -d` to start again.
