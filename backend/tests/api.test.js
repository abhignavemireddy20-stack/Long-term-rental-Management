import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';

// These values let the Express app initialize without connecting to a real
// Supabase project. The tested routes below return before any database call.
process.env.SUPABASE_URL ||= 'https://example.supabase.co';
process.env.SUPABASE_SERVICE_ROLE_KEY ||= 'test-service-role-key';
process.env.JWT_SECRET ||= 'test-only-jwt-secret';
process.env.VERCEL = '1';

const { default: app } = await import('../server.js');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
});

function staffToken() {
  return jwt.sign(
    { id: 'test-staff-id', name: 'Test Staff', email: 'staff@example.test', role: 'Staff' },
    process.env.JWT_SECRET
  );
}

async function request(path, { method = 'GET', body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers['content-type'] = 'application/json';
  if (token) headers.authorization = `Bearer ${token}`;

  return fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
}

test('GET /health returns a healthy status and timestamp', async () => {
  const response = await request('/health');
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.status, 'healthy');
  assert.ok(Number.isNaN(Date.parse(payload.timestamp)) === false);
});

test('POST /api/auth/login rejects missing credentials', async () => {
  const response = await request('/api/auth/login', {
    method: 'POST',
    body: {}
  });
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error, 'Email and password are required');
});

test('POST /api/clients rejects requests without an access token', async () => {
  const response = await request('/api/clients', {
    method: 'POST',
    body: {}
  });
  const payload = await response.json();

  assert.equal(response.status, 401);
  assert.equal(payload.error, 'Access token required');
});

test('POST /api/clients rejects an invalid access token', async () => {
  const response = await request('/api/clients', {
    method: 'POST',
    body: {},
    token: 'not-a-valid-token'
  });
  const payload = await response.json();

  assert.equal(response.status, 403);
  assert.equal(payload.error, 'Invalid or expired token');
});

test('POST /api/clients validates required fields for an authenticated user', async () => {
  const response = await request('/api/clients', {
    method: 'POST',
    body: {},
    token: staffToken()
  });
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error, 'Required fields are missing');
});

test('POST /api/clients rejects an invalid email address', async () => {
  const response = await request('/api/clients', {
    method: 'POST',
    token: staffToken(),
    body: {
      clientName: 'Test Client',
      email: 'not-an-email',
      phone: '1234567890',
      clientType: 'Production House',
      contractStartDate: '2026-01-01',
      renewalDate: '2030-01-01'
    }
  });
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error, 'Please enter a valid email address');
});

test('POST /api/clients rejects invalid phone characters', async () => {
  const response = await request('/api/clients', {
    method: 'POST',
    token: staffToken(),
    body: {
      clientName: 'Test Client',
      email: 'client@example.test',
      phone: 'call-me',
      clientType: 'Production House',
      contractStartDate: '2026-01-01',
      renewalDate: '2030-01-01'
    }
  });
  const payload = await response.json();

  assert.equal(response.status, 400);
  assert.equal(payload.error, 'Phone number must contain only numbers');
});

test('GET /api/logs denies Staff users because the route is Admin-only', async () => {
  const response = await request('/api/logs', {
    token: staffToken()
  });
  const payload = await response.json();

  assert.equal(response.status, 403);
  assert.equal(payload.error, 'Permission denied: Requires high authorization');
});
