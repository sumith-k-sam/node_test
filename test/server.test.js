import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.js';

async function withServer(fn) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((err) => (err ? reject(err) : resolve()))
    );
  }
}

describe('Simple Node.js App', () => {
  it('GET / returns HTML page', async () => {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/`);
      assert.equal(res.status, 200);
      assert.match(res.headers.get('content-type') ?? '', /text\/html/);
      const text = await res.text();
      assert.match(text, /Simple Node\.js App/);
    });
  });

  it('GET /health returns status ok', async () => {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/health`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.status, 'ok');
      assert.equal(typeof data.uptime, 'number');
    });
  });

  it('GET /api/hello uses default and custom name', async () => {
    await withServer(async (baseUrl) => {
      const defaultRes = await fetch(`${baseUrl}/api/hello`);
      assert.equal(defaultRes.status, 200);
      assert.deepEqual(await defaultRes.json(), { message: 'Hello, World!' });

      const customRes = await fetch(`${baseUrl}/api/hello?name=Node`);
      assert.equal(customRes.status, 200);
      assert.deepEqual(await customRes.json(), { message: 'Hello, Node!' });
    });
  });

  it('returns 404 JSON for unknown routes', async () => {
    await withServer(async (baseUrl) => {
      const res = await fetch(`${baseUrl}/unknown`);
      assert.equal(res.status, 404);
      assert.deepEqual(await res.json(), { error: 'Not Found' });
    });
  });
});
