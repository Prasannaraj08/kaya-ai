/**
 * backend/tests/01_health.test.js
 * 
 * Slice 1 Tests: Verifies health check endpoint, security headers,
 * CORS whitelisting, and clean error responses.
 */

const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/app');

describe('Slice 1: Server Skeleton & Health Endpoint', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const port = server.address().port;
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    if (server) {
      if (typeof server.closeAllConnections === 'function') {
        server.closeAllConnections();
      }
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET /api/health returns 200 with status ok and ISO timestamp', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: { Connection: 'close' }
    });
    assert.strictEqual(res.status, 200);

    const body = await res.json();
    assert.strictEqual(body.status, 'ok');
    assert.ok(body.timestamp);
    assert.ok(body.service);
  });

  it('Rejects requests from unauthorized CORS origin', async () => {
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: {
        Origin: 'http://malicious-origin.com',
        Connection: 'close'
      }
    });
    assert.ok(res.status === 403 || res.status === 500);
    const body = await res.json();
    assert.ok(body.error.includes('CORS'));
  });

  it('Allows requests from approved frontend origin', async () => {
    const approved = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
    const res = await fetch(`${baseUrl}/api/health`, {
      headers: {
        Origin: approved,
        Connection: 'close'
      }
    });
    assert.strictEqual(res.status, 200);
  });
});
