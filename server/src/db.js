import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import initSqlJs from 'sql.js';

let SQL = null;

export async function createDatabase(dbPath = './data/portfolio.db') {
  if (!SQL) {
    SQL = await initSqlJs();
  }

  const isMemory = dbPath === ':memory:';
  const resolvedPath = isMemory ? null : path.resolve(dbPath);

  let db;
  if (!isMemory && fs.existsSync(resolvedPath)) {
    const fileBuffer = fs.readFileSync(resolvedPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  const persist = () => {
    if (isMemory) return;
    const dir = path.dirname(resolvedPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const data = db.export();
    fs.writeFileSync(resolvedPath, Buffer.from(data));
  };

  // Schema creation
  db.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      is_read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS page_visits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      visitor_id TEXT NOT NULL,
      path TEXT NOT NULL DEFAULT '/',
      device_type TEXT NOT NULL DEFAULT 'desktop',
      referrer TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS project_views (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id TEXT NOT NULL,
      project_name TEXT NOT NULL,
      event_type TEXT NOT NULL DEFAULT 'view',
      visitor_id TEXT NOT NULL DEFAULT 'anonymous',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS login_attempts (
      email TEXT PRIMARY KEY,
      failed_count INTEGER NOT NULL DEFAULT 0,
      locked_until INTEGER
    );
  `);

  const run = (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    stmt.step();
    stmt.free();
    const lastIdRow = db.exec('SELECT last_insert_rowid() AS id');
    const lastInsertRowid = lastIdRow[0]?.values?.[0]?.[0] ?? null;
    const changes = db.getRowsModified();
    persist();
    return { lastInsertRowid, changes };
  };

  const get = (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const hasRow = stmt.step();
    const row = hasRow ? stmt.getAsObject() : null;
    stmt.free();
    return row;
  };

  const all = (sql, params = []) => {
    const stmt = db.prepare(sql);
    stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();
    return rows;
  };

  const seedAdmin = (email, password) => {
    if (!email || !password) return;
    const normalized = email.trim().toLowerCase();
    const existing = get('SELECT id FROM admins WHERE email = ?', [normalized]);
    if (!existing) {
      const hash = bcrypt.hashSync(password, 10);
      run('INSERT INTO admins (email, password_hash) VALUES (?, ?)', [normalized, hash]);
    }
  };

  persist();

  return {
    run,
    get,
    all,
    seedAdmin,
    close: () => db.close(),
  };
}
