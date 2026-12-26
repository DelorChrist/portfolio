import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createDatabase } from './db.js';
import { createApp } from './app.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 4000);
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'Christdelor56@gmail.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'DelorAdmin2026!';
const DB_PATH = process.env.DB_PATH || path.resolve(__dirname, '../data/portfolio.db');
const STATIC_DIR = path.resolve(__dirname, '../public');
const CORS_ORIGINS = (
  process.env.CORS_ORIGIN ||
  'http://localhost:5173,https://delorchrist-folio.site,https://www.delorchrist-folio.site,https://delorchrist.github.io'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const db = await createDatabase(DB_PATH);
db.seedAdmin(ADMIN_EMAIL, ADMIN_PASSWORD);

const app = createApp({
  db,
  jwtSecret: JWT_SECRET,
  corsOrigins: CORS_ORIGINS,
  staticDir: STATIC_DIR,
});

app.listen(PORT, () => {
  console.log(`Portfolio fullstack app running on port ${PORT}`);
  console.log(`Admin account ready: ${ADMIN_EMAIL}`);
});
