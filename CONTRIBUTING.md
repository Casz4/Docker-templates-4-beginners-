# Contributing to Docker Templates 4 Beginners!

Thank you for helping grow this collection! Adding your own starter template takes just a few minutes.

## Rules for New Templates

1. **Keep it minimal & self-contained:** Your template should work out of the box with `docker compose up`.
2. **One folder per template:** Create a new folder in the root directory using `kebab-case` (e.g., `node-express-mongo`, `redis-commander`).
3. **No secrets:** Never commit real passwords or `.env` files. Use `.env.example` instead.
4. **Include a `README.md`:** Briefly explain what the template does, how to start it, which ports it uses, and how to stop it.

## How to Submit a Pull Request

1. **Fork** this repository.
2. Create a new branch (`git checkout -b add-my-template`).
3. Add your template folder and update the table in the root `README.md`.
4. Test your template locally (`docker compose up`) to make sure it runs cleanly.
5. Open a **Pull Request** describing your template!
