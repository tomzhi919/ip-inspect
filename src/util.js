import https from 'node:https';
import http from 'node:http';

export function fetch(url) {
  const mod = url.startsWith('https') ? https : http;
  return new Promise((resolve, reject) => {
    mod.get(url, { headers: { 'User-Agent': 'ip-inspect/1.0' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

export function table(rows) {
  const maxKey = Math.max(...rows.map(([k]) => k.length));
  return rows.map(([k, v]) => `  \x1b[90m${k.padEnd(maxKey)}\x1b[0m  ${v}`).join('\n');
}

export function heading(text) {
  return `\n\x1b[1m\x1b[36m${text}\x1b[0m\n`;
}
