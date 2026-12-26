import jwt from 'jsonwebtoken';

export function requireAdmin(jwtSecret) {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';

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
