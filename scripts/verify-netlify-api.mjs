import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { handler } from '../netlify/functions/api.mjs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

const envFile = new URL('../server/.env', import.meta.url);
const required = ['JWT_SECRET', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY', 'FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY'];
const saved = Object.fromEntries(required.map(name => [name, process.env[name]]));
for (const name of required) delete process.env[name];
const request = (path, options = {}) => ({
  httpMethod: 'GET',
  path,
  headers: { host: 'localhost' },
  queryStringParameters: null,
  multiValueQueryStringParameters: null,
  requestContext: { identity: { sourceIp: '127.0.0.1' } },
  body: null,
  isBase64Encoded: false,
  ...options,
});
const context = { callbackWaitsForEmptyEventLoop: false };

const unconfigured = await handler(request('/api/health'), context);
assert.equal(unconfigured.statusCode, 503);
assert.equal(JSON.parse(unconfigured.body).code, 'BACKEND_NOT_CONFIGURED');
assert.ok(!unconfigured.body.includes('SUPABASE_SERVICE_ROLE_KEY'));

for (const name of required) {
  if (saved[name] !== undefined) process.env[name] = saved[name];
}
dotenv.config({ path: fileURLToPath(envFile) });
if (required.some(name => !process.env[name])) {
  console.log('Passed: missing-configuration response. Live API checks skipped: backend environment is incomplete.');
  process.exit(0);
}
process.env.NETLIFY = 'true';
const { default: app } = await import('../server/app.js');
assert.equal(typeof app.listen, 'function');
const protectedPaths = ['/api/bookings', '/api/leads', '/api/admin/users', '/.netlify/functions/api/bookings'];
for (const path of protectedPaths) {
  const response = await handler(request(path), context);
  assert.equal(response.statusCode, 401, path + ' should require authentication');
}
const invalidToken = await handler(request('/api/bookings', { headers: { host: 'localhost', authorization: 'Bearer invalid-token' } }), context);
assert.equal(invalidToken.statusCode, 403);
assert.equal(JSON.parse(invalidToken.body).code, 'JWT_VERIFICATION_FAILED');
const invalidBooking = await handler(request('/api/bookings', { httpMethod: 'POST', headers: { host: 'localhost', 'content-type': 'application/json' }, body: '{}' }), context);
assert.equal(invalidBooking.statusCode, 400);

// A restricted user token must never pass an admin-only authorization check.
const restrictedToken = jwt.sign({ id: '00000000-0000-4000-8000-000000000000', role: 'user', email: 'api-test@example.invalid' }, process.env.JWT_SECRET, { expiresIn: '1m' });
const restricted = await handler(request('/api/admin/users', { headers: { host: 'localhost', authorization: 'Bearer ' + restrictedToken } }), context);
assert.equal(restricted.statusCode, 403);

const health = await handler(request('/.netlify/functions/api/health'), context);
console.log(JSON.stringify({ auth: 'passed', adminAuthorization: 'passed', invalidBooking: 'passed', functionRouting: 'passed', database: JSON.parse(health.body).database }));
assert.equal(health.statusCode, 200, 'The backend must be able to read its Supabase services table.');
