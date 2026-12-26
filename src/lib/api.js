const API_BASE = (
  import.meta.env.VITE_API_URL ?? (import.meta.env.DEV ? 'http://localhost:4000' : '')
).replace(/\/+$/, '');

async function request(path, options = {}) {
  const { withCredentials = false, headers = {}, ...rest } = options;
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: finalHeaders,
    ...(withCredentials ? { credentials: 'include' } : {}),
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
      withCredentials: true,
      body: JSON.stringify({ email, password }),
    }),
  adminLogout: () =>
    request('/api/admin/logout', {
      method: 'POST',
      withCredentials: true,
    }),
  getAdminMe: () =>
    request('/api/admin/me', {
      withCredentials: true,
    }),
  getAdminStats: () =>
    request('/api/admin/stats', {
      withCredentials: true,
    }),
  getAdminMessages: (filter = 'all') =>
    request(`/api/admin/messages?filter=${encodeURIComponent(filter)}`, {
      withCredentials: true,
    }),
  toggleMessageRead: (id, isRead) =>
    request(`/api/admin/messages/${id}/read`, {
      method: 'PATCH',
      withCredentials: true,
      body: JSON.stringify({ isRead }),
    }),
  deleteMessage: (id) =>
    request(`/api/admin/messages/${id}`, {
      method: 'DELETE',
      withCredentials: true,
    }),
};
