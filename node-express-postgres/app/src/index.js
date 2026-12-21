const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    'postgres://app_user:app_password@localhost:5432/app_db',
});

app.use(express.json());

// Root route: proves the API is up.
app.get('/', (req, res) => {
  res.json({ message: 'Express + PostgreSQL starter is running!' });
});

// Health route: also checks the database connection.
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'error', database: 'unreachable' });
  }
});

// Example route: returns the current time from PostgreSQL.
app.get('/api/time', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() AS now');
    res.json({ databaseTime: result.rows[0].now });
  } catch (err) {
    res.status(500).json({ error: 'Database query failed' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
