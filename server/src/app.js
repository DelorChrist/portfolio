import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ADMIN_COOKIE_NAME, requireAdmin } from './middleware/auth.js';

export function createApp({
  db,
  jwtSecret,
  corsOrigins = [],
  staticDir = null,
  cspReportOnly = false,
  maxFailedAttempts = 5,
  lockoutMinutes = 15,
}) {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const allowedOrigins = corsOrigins.filter((o) => o && o !== '*');

  const adminCookieOptions = {
    httpOnly: true,
    secure: isProd,
    sameSite: 'strict',
    path: '/api/admin',
    maxAge: 24 * 60 * 60 * 1000,
  };

  app.set('trust proxy', 1);
  app.use(
    helmet({
      contentSecurityPolicy: {
        reportOnly: cspReportOnly,
        useDefaults: false,
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com'],
          imgSrc: ["'self'", 'data:'],
          connectSrc: ["'self'", ...allowedOrigins],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use(
    cors({
      origin: (origin, callback) => {
        // Same-origin non-CORS requests (no Origin header) are allowed by browsers;
        // cross-origin requests must strictly match allowedOrigins (never '*').
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origine CORS non autorisée'));
      },
      credentials: true,
    })
  );
  app.use(express.json({ limit: '100kb' }));

  const publicLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
  });

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
  });

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'delor-christ-portfolio-api' });
  });

  // Public: Submit contact message
  app.post('/api/messages', publicLimiter, (req, res) => {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim();
    const message = String(req.body?.message || '').trim();

    if (name.length < 2 || name.length > 120) {
      return res.status(400).json({ error: 'Nom invalide (2 à 120 caractères).' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      return res.status(400).json({ error: 'Adresse email invalide.' });
    }
    if (message.length < 5 || message.length > 3000) {
      return res.status(400).json({ error: 'Message invalide (5 à 3000 caractères).' });
    }

    const result = db.run(
      'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );

    return res.status(201).json({
      id: result.lastInsertRowid,
      status: 'received',
    });
  });

  // Public: Track portfolio visit
  app.post('/api/track/visit', publicLimiter, (req, res) => {
    const visitorId = String(req.body?.visitorId || 'anonymous').slice(0, 80);
    const visitPath = String(req.body?.path || '/').slice(0, 120);
    const deviceType = req.body?.deviceType === 'mobile' ? 'mobile' : 'desktop';
    const referrer = String(req.body?.referrer || '').slice(0, 200);

    db.run(
      'INSERT INTO page_visits (visitor_id, path, device_type, referrer) VALUES (?, ?, ?, ?)',
      [visitorId, visitPath, deviceType, referrer]
    );

    return res.status(201).json({ ok: true });
  });

  // Public: Track project view or click
  app.post('/api/track/project', publicLimiter, (req, res) => {
    const projectId = String(req.body?.projectId || '').trim().slice(0, 80);
    const projectName = String(req.body?.projectName || projectId).trim().slice(0, 120);
    const allowedEvents = ['view', 'click_github', 'click_live'];
    const eventType = allowedEvents.includes(req.body?.eventType)
      ? req.body.eventType
      : 'view';
    const visitorId = String(req.body?.visitorId || 'anonymous').slice(0, 80);

    if (!projectId) {
      return res.status(400).json({ error: 'projectId requis.' });
    }

    db.run(
      'INSERT INTO project_views (project_id, project_name, event_type, visitor_id) VALUES (?, ?, ?, ?)',
      [projectId, projectName, eventType, visitorId]
    );

    return res.status(201).json({ ok: true });
  });

  // Admin: Login
  app.post('/api/admin/login', authLimiter, (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis.' });
    }

    const now = Date.now();
    const attempt = db.get(
      'SELECT failed_count, locked_until FROM login_attempts WHERE email = ?',
      [email]
    );

    if (attempt?.locked_until && now < Number(attempt.locked_until)) {
      const remainingMs = Number(attempt.locked_until) - now;
      const remainingMinutes = Math.max(1, Math.ceil(remainingMs / 60000));
      res.set('Retry-After', String(Math.ceil(remainingMs / 1000)));
      return res.status(429).json({
        error: `Compte temporairement verrouillé après trop de tentatives échouées. Réessayez dans ${remainingMinutes} minute(s).`,
      });
    }

    const currentFailures =
      attempt && (!attempt.locked_until || now >= Number(attempt.locked_until))
        ? attempt.locked_until
          ? 0
          : Number(attempt.failed_count || 0)
        : 0;

    const admin = db.get('SELECT id, email, password_hash FROM admins WHERE email = ?', [email]);
    if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
      const nextFailures = currentFailures + 1;
      if (nextFailures >= maxFailedAttempts) {
        const lockedUntil = now + lockoutMinutes * 60 * 1000;
        db.run(
          `INSERT INTO login_attempts (email, failed_count, locked_until)
           VALUES (?, ?, ?)
           ON CONFLICT(email) DO UPDATE SET failed_count = excluded.failed_count, locked_until = excluded.locked_until`,
          [email, nextFailures, lockedUntil]
        );
        res.set('Retry-After', String(lockoutMinutes * 60));
        return res.status(429).json({
          error: `Trop de tentatives échouées. Compte verrouillé pendant ${lockoutMinutes} minutes.`,
        });
      }

      db.run(
        `INSERT INTO login_attempts (email, failed_count, locked_until)
         VALUES (?, ?, NULL)
         ON CONFLICT(email) DO UPDATE SET failed_count = excluded.failed_count, locked_until = NULL`,
        [email, nextFailures]
      );
      return res.status(401).json({ error: 'Identifiants incorrects.' });
    }

    // Successful login: clear any prior failed attempts
    db.run('DELETE FROM login_attempts WHERE email = ?', [email]);

    const token = jwt.sign(
      { sub: admin.id, email: admin.email, role: 'admin' },
      jwtSecret,
      { expiresIn: '24h' }
    );

    res.cookie(ADMIN_COOKIE_NAME, token, adminCookieOptions);

    return res.json({
      admin: { id: admin.id, email: admin.email },
    });
  });

  // Admin: Logout (clears httpOnly cookie)
  app.post('/api/admin/logout', (_req, res) => {
    res.clearCookie(ADMIN_COOKIE_NAME, {
      httpOnly: true,
      secure: isProd,
      sameSite: 'strict',
      path: '/api/admin',
    });
    return res.json({ ok: true });
  });

  const adminAuth = requireAdmin(jwtSecret);

  // Admin: Verify current cookie session
  app.get('/api/admin/me', adminAuth, (req, res) => {
    return res.json({
      admin: { id: req.admin.sub, email: req.admin.email },
    });
  });

  // Admin: Aggregated analytics & stats
  app.get('/api/admin/stats', adminAuth, (_req, res) => {
    const totalVisitsRow = db.get('SELECT COUNT(*) AS count FROM page_visits');
    const uniqueVisitorsRow = db.get('SELECT COUNT(DISTINCT visitor_id) AS count FROM page_visits');
    const todayVisitsRow = db.get(
      "SELECT COUNT(*) AS count FROM page_visits WHERE date(created_at) = date('now')"
    );
    const devicesRows = db.all(
      'SELECT device_type, COUNT(*) AS count FROM page_visits GROUP BY device_type'
    );

    const last7DaysRaw = db.all(`
      SELECT date(created_at) AS day, COUNT(*) AS visits
      FROM page_visits
      WHERE date(created_at) >= date('now', '-6 days')
      GROUP BY date(created_at)
      ORDER BY day ASC
    `);

    // Build complete 7-day timeline (including 0-visit days)
    const dayMap = new Map(last7DaysRaw.map((r) => [r.day, Number(r.visits)]));
    const visitsByDay = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setUTCDate(d.getUTCDate() - i);
      const iso = d.toISOString().slice(0, 10);
      visitsByDay.push({ day: iso, visits: dayMap.get(iso) || 0 });
    }

    const projectRanking = db.all(`
      SELECT
        project_id AS projectId,
        project_name AS projectName,
        SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END) AS views,
        SUM(CASE WHEN event_type = 'click_github' THEN 1 ELSE 0 END) AS githubClicks,
        SUM(CASE WHEN event_type = 'click_live' THEN 1 ELSE 0 END) AS liveClicks,
        COUNT(*) AS totalInteractions
      FROM project_views
      GROUP BY project_id, project_name
      ORDER BY views DESC, totalInteractions DESC
    `);

    const msgCounts = db.get(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) AS unread
      FROM messages
    `);

    const devices = { desktop: 0, mobile: 0 };
    devicesRows.forEach((r) => {
      if (r.device_type === 'mobile') devices.mobile = Number(r.count);
      else devices.desktop = Number(r.count);
    });

    return res.json({
      visits: {
        total: Number(totalVisitsRow?.count || 0),
        unique: Number(uniqueVisitorsRow?.count || 0),
        today: Number(todayVisitsRow?.count || 0),
        devices,
        last7Days: visitsByDay,
      },
      projects: {
        mostViewed: projectRanking[0] || null,
        ranking: projectRanking,
      },
      messages: {
        total: Number(msgCounts?.total || 0),
        unread: Number(msgCounts?.unread || 0),
      },
    });
  });

  // Admin: List messages
  app.get('/api/admin/messages', adminAuth, (req, res) => {
    const filter = req.query.filter;
    let sql = 'SELECT id, name, email, message, is_read, created_at FROM messages';
    if (filter === 'unread') sql += ' WHERE is_read = 0';
    else if (filter === 'read') sql += ' WHERE is_read = 1';
    sql += ' ORDER BY datetime(created_at) DESC, id DESC';

    const items = db.all(sql).map((m) => ({
      ...m,
      is_read: Boolean(m.is_read),
    }));

    return res.json({ messages: items });
  });

  // Admin: Toggle message read status
  app.patch('/api/admin/messages/:id/read', adminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Identifiant invalide.' });
    }
    const existing = db.get('SELECT id, is_read FROM messages WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Message introuvable.' });
    }

    const nextRead =
      typeof req.body?.isRead === 'boolean'
        ? req.body.isRead
          ? 1
          : 0
        : existing.is_read
          ? 0
          : 1;

    db.run('UPDATE messages SET is_read = ? WHERE id = ?', [nextRead, id]);
    return res.json({ id, is_read: Boolean(nextRead) });
  });

  // Admin: Delete message
  app.delete('/api/admin/messages/:id', adminAuth, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: 'Identifiant invalide.' });
    }
    const result = db.run('DELETE FROM messages WHERE id = ?', [id]);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Message introuvable.' });
    }
    return res.json({ deleted: true, id });
  });

  // Serve built React frontend when deployed as a unified app (e.g., o2switch)
  if (staticDir && fs.existsSync(staticDir)) {
    app.use(express.static(staticDir, { maxAge: '7d' }));
    app.get(/^(?!\/api(?:\/|$)).*/, (_req, res) => {
      res.sendFile(path.join(staticDir, 'index.html'));
    });
  }

  return app;
}
