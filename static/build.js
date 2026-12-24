const fs = require('fs');
const version = fs.readFileSync('version.txt', 'utf8').trim();
if (version === 'broken') { console.error('QA: this build fails on purpose'); process.exit(1); }
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', '<!doctype html><title>qa static</title><h1>qa_hosting static from GitHub, version ' + version + '</h1>');
console.log('QA: built version ' + version);
