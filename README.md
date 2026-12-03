# Simple Node.js App

A minimal zero-dependency Node.js HTTP server using built-in `node:http` and `node:test`.

## Run

```bash
node src/index.js
```

Or with npm (in Command Prompt, or PowerShell using `npm.cmd`):

```bash
npm start
```

The server listens on `http://127.0.0.1:3000` by default (configurable via `PORT` and `HOST` environment variables).

## Docker

```bash
docker build -t simple-node-app .
docker run -p 3000:3000 simple-node-app
```

## Endpoints

- `GET /` — HTML welcome page
- `GET /health` — JSON health check (`{ "status": "ok", "uptime": ... }`)
- `GET /api/hello?name=World` — JSON greeting (`{ "message": "Hello, World!" }`)

## Test

```bash
node --test
```
