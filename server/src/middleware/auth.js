import jwt from 'jsonwebtoken';

export const ADMIN_COOKIE_NAME = 'dc_admin_session';

export function parseCookies(cookieHeader = '') {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

export function requireAdmin(jwtSecret) {
  return (req, res, next) => {
    const cookies = parseCookies(req.headers.cookie || '');
    const token = cookies[ADMIN_COOKIE_NAME] || '';

    if (!token) {
      return res.status(401).json({ error: 'Authentification requise.' });
    }

    try {
      const payload = jwt.verify(token, jwtSecret);
      req.admin = payload;
      return next();
    } catch {
      return res.status(401).json({ error: 'Session expirée ou invalide.' });
    }
  };
}
