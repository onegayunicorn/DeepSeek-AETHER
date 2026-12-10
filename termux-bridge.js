'use strict';

const http = require('node:http');
const { execFile } = require('node:child_process');

const HOST = '127.0.0.1';
const PORT = Number(process.env.AETHER_BRIDGE_PORT || 8787);
const ALLOWED_ORIGIN = (process.env.AETHER_ALLOWED_ORIGIN || '').replace(/\/$/, '');

function send(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(payload));
}

function cors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;
  if (!ALLOWED_ORIGIN || origin !== ALLOWED_ORIGIN) return false;
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Accept');
  return true;
}

const server = http.createServer((req, res) => {
  if (!cors(req, res)) return send(res, 403, { error: 'origin_not_allowed' });
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'Cache-Control': 'no-store' });
    return res.end();
  }
  if (req.method !== 'GET') return send(res, 405, { error: 'method_not_allowed' });

  const pathname = new URL(req.url, `http://${HOST}:${PORT}`).pathname;
  if (pathname === '/health') return send(res, 200, { ok: true });
  if (pathname === '/status') return send(res, 200, { service: 'AETHER Termux read-only bridge', endpoints: ['/health', '/status', '/battery'] });
  if (pathname !== '/battery') return send(res, 404, { error: 'not_found' });

  execFile('termux-battery-status', [], { timeout: 5000, maxBuffer: 16 * 1024 }, (error, stdout) => {
    if (error) return send(res, 503, { error: 'battery_unavailable', message: 'Check Termux:API installation and Android permission.' });
    try {
      return send(res, 200, JSON.parse(stdout));
    } catch {
      return send(res, 502, { error: 'invalid_battery_response' });
    }
  });
});

server.on('error', (error) => {
  console.error(`AETHER bridge could not start: ${error.message}`);
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log(`AETHER read-only bridge listening on http://${HOST}:${PORT}`);
  console.log(ALLOWED_ORIGIN ? `Allowed browser origin: ${ALLOWED_ORIGIN}` : 'No browser origin allowed; set AETHER_ALLOWED_ORIGIN to enable browser requests.');
});
