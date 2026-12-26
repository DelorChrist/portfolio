const API_BASE = (
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:4000' : '')
).replace(/\/+$/, '');

const TOKEN_KEY = 'dc-admin-jwt';

export function getAdminToken() {
  return window.localStorage.getItem(TOKEN_KEY) || '';
}

export function setAdminToken(token) {
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const { auth = false, headers = {}, ...rest } = options;
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };
  if (auth) {
    const token = getAdminToken();
    if (token) finalHeaders.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: finalHeaders,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Erreur serveur (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  baseUrl: API_BASE,
  sendMessage: (payload) =>
    request('/api/messages', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  trackVisit: (payload) =>
    request('/api/track/visit', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  trackProject: (payload) =>
    request('/api/track/project', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminLogin: (email, password) =>
    request('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getAdminStats: () => request('/api/admin/stats', { auth: true }),
  getAdminMessages: (filter = 'all') =>
    request(`/api/admin/messages?filter=${encodeURIComponent(filter)}`, {
      auth: true,
    }),
  toggleMessageRead: (id, isRead) =>
    request(`/api/admin/messages/${id}/read`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ isRead }),
    }),
  deleteMessage: (id) =>
    request(`/api/admin/messages/${id}`, {
      method: 'DELETE',
      auth: true,
    }),
};
