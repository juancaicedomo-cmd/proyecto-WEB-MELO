const jwt = require('jsonwebtoken');

/**
 * Verifica Bearer JWT y adjunta req.user = { id, email, rol }
 */
function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, mensaje: 'Token requerido' });
  }
  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret');
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ ok: false, mensaje: 'Token inválido o expirado' });
  }
}

/** Solo rol admin */
function adminOnly(req, res, next) {
  if (!req.user || req.user.rol !== 'admin') {
    return res.status(403).json({ ok: false, mensaje: 'Acceso solo administradores' });
  }
  next();
}

module.exports = { authRequired, adminOnly };
