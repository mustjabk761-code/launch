const fs = require('fs');
const KEY = 'a7f3c9e21b8d4f6a9c0e5d2b7f1a3c84';
const HOST = 'launch.globaltoolsbox.online';

function urls(file) {
  const x = fs.readFileSync(file, 'utf8');
  return (x.match(/<loc>[^<]+<\/loc>/g) || []).map(s => s.slice(5, -6).trim());
}

async function main() {
  const old = new Set(urls('/tmp/old-sitemap.xml'));
  if (!old.size) return console.log('No old sitemap, skipped.');
  const fresh = urls('sitemap.xml').filter(u => !old.has(u)).slice(0, 10000);
  if (!fresh.length) return console.log('No new URLs.');
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList: fresh })
  });
  console.log('Sent ' + fresh.length + ' URLs, status ' + res.status);
}

main();
