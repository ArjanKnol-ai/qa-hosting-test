const http = require('http');
const fs = require('fs');
const ms = require('ms');
const version = fs.readFileSync(__dirname + '/version.txt', 'utf8').trim();
const started = Date.now();
http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  const json = (code, body) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(body)); };
  if (path === '/health') return json(200, { ok: true });
  if (path === '/info') return json(200, { version, node: process.version, uptime: ms(Date.now() - started) });
  if (path === '/') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<h1>qa_hosting web app from GitHub, version ' + version + '</h1>'); }
  json(404, { ok: false });
}).listen(process.env.PORT || 3000, () => console.log('listening, version ' + version));
