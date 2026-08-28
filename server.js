// Payday Splitter — serves the app (index.html) and a tiny sync API on one service.
const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA_DIR = process.env.DATA_DIR || '/data';
const FILE = path.join(DATA_DIR, 'store.json');
const INDEX = path.join(__dirname, 'index.html');
const PORT = process.env.PORT || 3000;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};
const isCode = c => typeof c === 'string' && /^[A-Za-z0-9_-]{4,64}$/.test(c);

function load() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); } catch (e) { return {}; }
}
function save(obj) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(obj));
  fs.renameSync(tmp, FILE);
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }

  if (u.pathname === '/health') { res.writeHead(200, CORS); return res.end('ok'); }

  if (u.pathname === '/state') {
    const code = u.searchParams.get('code');
    if (!isCode(code)) { res.writeHead(400, { ...CORS, 'Content-Type': 'application/json' }); return res.end('{"error":"bad code"}'); }
    if (req.method === 'GET') {
      const rec = load()[code] || null;
      res.writeHead(200, { ...CORS, 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(rec));
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', d => { body += d; if (body.length > 1e6) req.destroy(); });
      req.on('end', () => {
        let data;
        try { data = JSON.parse(body); } catch (e) { res.writeHead(400, { ...CORS, 'Content-Type': 'application/json' }); return res.end('{"error":"bad json"}'); }
        try {
          const store = load();
          store[code] = { data, updated: Date.now() };
          save(store);
          res.writeHead(200, { ...CORS, 'Content-Type': 'application/json' });
          res.end('{"ok":true}');
        } catch (e) {
          console.error(e);
          res.writeHead(500, { ...CORS, 'Content-Type': 'application/json' });
          res.end('{"error":"save failed"}');
        }
      });
      return;
    }
    res.writeHead(405, CORS); return res.end('method not allowed');
  }

  // Everything else: serve the app.
  if (req.method === 'GET') {
    fs.readFile(INDEX, (err, buf) => {
      if (err) { res.writeHead(500, CORS); return res.end('index missing'); }
      res.writeHead(200, { ...CORS, 'Content-Type': 'text/html; charset=utf-8' });
      res.end(buf);
    });
    return;
  }
  res.writeHead(404, CORS); res.end('not found');
});

server.listen(PORT, () => console.log('payday app+api listening on ' + PORT + ', data dir ' + DATA_DIR));
