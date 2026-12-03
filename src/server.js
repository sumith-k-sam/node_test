import http from 'node:http';

const HTML_PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Simple Node.js App</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 640px; margin: 4rem auto; padding: 0 1rem; color: #1f2937; }
    code { background: #f3f4f6; padding: 0.15rem 0.35rem; border-radius: 4px; }
    a { color: #2563eb; }
  </style>
</head>
<body>
  <h1>Simple Node.js App</h1>
  <p>The server is running.</p>
  <ul>
    <li><a href="/health"><code>GET /health</code></a> — service health status</li>
    <li><a href="/api/hello?name=World"><code>GET /api/hello?name=World</code></a> — sample JSON greeting</li>
  </ul>
</body>
</html>
`;

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

/**
 * Create the HTTP server instance.
 * @returns {http.Server}
 */
export function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);

    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': Buffer.byteLength(HTML_PAGE),
      });
      res.end(HTML_PAGE);
      return;
    }

    if (req.method === 'GET' && url.pathname === '/health') {
      sendJson(res, 200, { status: 'ok', uptime: process.uptime() });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/api/hello') {
      const name = url.searchParams.get('name')?.trim() || 'World';
      sendJson(res, 200, { message: `Hello, ${name}!` });
      return;
    }

    sendJson(res, 404, { error: 'Not Found' });
  });
}
