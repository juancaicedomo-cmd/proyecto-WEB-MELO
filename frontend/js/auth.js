
const AUTH_KEY = 'mini_tienda_token';
const USER_KEY = 'mini_tienda_usuario';

function getToken() {
  return sessionStorage.getItem(AUTH_KEY);
}

function setAuth(token, usuario) {
  sessionStorage.setItem(AUTH_KEY, token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(usuario));
}

function clearAuth() {
  sessionStorage.removeItem(AUTH_KEY);
  sessionStorage.removeItem(USER_KEY);
}

function getUsuario() {
  const raw = sessionStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function authHeaders() {
  const t = getToken();
  const h = { 'Content-Type': 'application/json' };
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

function requireLogin(redirectTo = '/login.html') {
  if (!getToken()) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

function requireAdmin() {
  const u = getUsuario();
  if (!getToken() || !u || u.rol !== 'admin') {
    window.location.href = '/index.html';
    return false;
  }
  return true;
}
