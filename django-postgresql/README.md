# Django + PostgreSQL Starter

A minimal, ready-to-use Django 5.1 + PostgreSQL 16 starter template for local development. It automatically initializes a Django project on first boot, connects it to PostgreSQL, and runs initial migrations.

## Services & Ports

* **web (`Django 5.1`):** `http://localhost:8000`
* **db (`PostgreSQL 16 Alpine`):** Internal port `5432`

## Quick Start

1. Make sure Docker Desktop is running.
2. Copy `.env.example` to `.env` inside this folder:
   ```bash
   cp .env.example .env
   ```
3. Build and start the containers:
   ```bash
   docker compose up --build -d
   ```
4. Open `http://localhost:8000` in your browser to verify the Django welcome page.

## Useful Commands

* **View application logs:**
  ```bash
  docker compose logs -f web
  ```
* **Create a Django superuser:**
  ```bash
  docker compose exec web python manage.py createsuperuser
  ```
* **Stop the containers:**
  ```bash
  docker compose down
  ```
* **Stop and remove database volume (clean reset):**
  ```bash
  docker compose down -v
  ```
