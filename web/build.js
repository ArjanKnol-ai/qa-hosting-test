const fs = require('fs');
const version = fs.readFileSync('version.txt', 'utf8').trim();
if (version === 'broken') { console.error('QA: this build fails on purpose'); process.exit(1); }
console.log('QA: built version ' + version);
