import net from 'node:net';
import { heading } from '../util.js';

const COMMON_PORTS = [21,22,25,53,80,110,143,443,465,587,993,995,3000,3306,5432,6379,8080,8443,9090];

function scanPort(host, port, timeout = 1500) {
  return new Promise((resolve) => {
    const sock = new net.Socket();
    sock.setTimeout(timeout);
    sock.on('connect', () => { sock.destroy(); resolve({ port, open: true }); });
    sock.on('timeout', () => { sock.destroy(); resolve({ port, open: false }); });
    sock.on('error', () => { sock.destroy(); resolve({ port, open: false }); });
    sock.connect(port, host);
  });
}

export async function portscan(host, opts) {
  if (!host) throw new Error('Usage: ip-inspect scan <host>');

  console.log(heading(`Port Scan: ${host}`));
  console.log(`  Scanning ${COMMON_PORTS.length} common ports...\n`);

  const results = await Promise.all(COMMON_PORTS.map(p => scanPort(host, p)));
  const open = results.filter(r => r.open);

  if (opts.json) { console.log(JSON.stringify(open, null, 2)); return; }

  if (open.length === 0) { console.log('  No open ports found.'); return; }

  console.log(`  \x1b[32m${open.length} open port(s):\x1b[0m\n`);
  for (const { port } of open) {
    const svc = SERVICE_MAP[port] || 'unknown';
    console.log(`    \x1b[32m●\x1b[0m :${port}\t${svc}`);
  }
}

const SERVICE_MAP = {
  21:'FTP',22:'SSH',25:'SMTP',53:'DNS',80:'HTTP',110:'POP3',
  143:'IMAP',443:'HTTPS',465:'SMTPS',587:'Submission',993:'IMAPS',
  995:'POP3S',3000:'Dev',3306:'MySQL',5432:'PostgreSQL',
  6379:'Redis',8080:'HTTP-Alt',8443:'HTTPS-Alt',9090:'Proxy'
};
