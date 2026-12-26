import test from 'node:test';
import assert from 'node:assert/strict';
import { createDatabase } from '../src/db.js';
import { createApp } from '../src/app.js';

let server;
let baseUrl;
let db;

test.before(async () => {
  db = await createDatabase(':memory:');
  db.seedAdmin('admin@test.com', 'Secret123!');
  const app = createApp({ db, jwtSecret: 'test-jwt-secret', corsOrigins: ['*'] });
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (db) db.close();
});

test('GET /api/health returns ok', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.ok, true);
});

test('Public endpoints reject invalid message and accept valid message + visits + project views', async () => {
  // Invalid message
  const bad = await fetch(`${baseUrl}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'invalid', message: 'hi' }),
  });
  assert.equal(bad.status, 400);

  // Valid message
  const okMsg = await fetch(`${baseUrl}/api/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Kouassi Jean',
      email: 'jean@example.com',
      message: 'Bonjour Delor, je souhaite discuter de mon projet mobile.',
    }),
  });
  assert.equal(okMsg.status, 201);

  // Track 2 visits from 2 unique visitors
  await fetch(`${baseUrl}/api/track/visit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId: 'v1', deviceType: 'desktop' }),
  });
  await fetch(`${baseUrl}/api/track/visit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ visitorId: 'v2', deviceType: 'mobile' }),
  });

  // Track project views (Stock Pro viewed 2x, Resto Pro viewed 1x)
  await fetch(`${baseUrl}/api/track/project`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId: 'stock-pro', projectName: 'Stock Pro', eventType: 'view' }),
  });
  await fetch(`${baseUrl}/api/track/project`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId: 'stock-pro', projectName: 'Stock Pro', eventType: 'view' }),
  });
  await fetch(`${baseUrl}/api/track/project`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId: 'resto-pro', projectName: 'Resto Pro', eventType: 'view' }),
  });
});

test('Admin routes block unauthenticated requests and work with valid JWT', async () => {
  // Unauthenticated -> 401
  const unauth = await fetch(`${baseUrl}/api/admin/stats`);
  assert.equal(unauth.status, 401);

  // Wrong password -> 401
  const badLogin = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@test.com', password: 'wrong' }),
  });
  assert.equal(badLogin.status, 401);

  // Valid login -> 200 + token
  const login = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@test.com', password: 'Secret123!' }),
  });
  assert.equal(login.status, 200);
  const { token } = await login.json();
  assert.ok(token);

  const authHeaders = { Authorization: `Bearer ${token}` };

  // Stats check
  const statsRes = await fetch(`${baseUrl}/api/admin/stats`, { headers: authHeaders });
  assert.equal(statsRes.status, 200);
  const stats = await statsRes.json();
  assert.equal(stats.visits.total, 2);
  assert.equal(stats.visits.unique, 2);
  assert.equal(stats.projects.mostViewed.projectId, 'stock-pro');
  assert.equal(stats.projects.mostViewed.views, 2);
  assert.equal(stats.messages.total, 1);
  assert.equal(stats.messages.unread, 1);

  // List messages + mark read + delete
  const msgRes = await fetch(`${baseUrl}/api/admin/messages`, { headers: authHeaders });
  const { messages } = await msgRes.json();
  assert.equal(messages.length, 1);
  assert.equal(messages[0].is_read, false);

  const patchRes = await fetch(`${baseUrl}/api/admin/messages/${messages[0].id}/read`, {
    method: 'PATCH',
    headers: { ...authHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ isRead: true }),
  });
  assert.equal(patchRes.status, 200);
  const patched = await patchRes.json();
  assert.equal(patched.is_read, true);

  const delRes = await fetch(`${baseUrl}/api/admin/messages/${messages[0].id}`, {
    method: 'DELETE',
    headers: authHeaders,
  });
  assert.equal(delRes.status, 200);
});
