import tls from 'node:tls';
import { table, heading } from '../util.js';

export async function sslcheck(host, opts) {
  if (!host) throw new Error('Usage: ip-inspect ssl <host>');

  const cert = await new Promise((resolve, reject) => {
    const sock = tls.connect(443, host, { servername: host }, () => {
      const c = sock.getPeerCertificate();
      sock.end();
      resolve(c);
    });
    sock.on('error', reject);
    sock.setTimeout(5000, () => { sock.destroy(); reject(new Error('Timeout')); });
  });

  const info = {
    subject: cert.subject?.CN || '—',
    issuer: cert.issuer?.O || cert.issuer?.CN || '—',
    valid_from: cert.valid_from,
    valid_to: cert.valid_to,
    days_left: Math.floor((new Date(cert.valid_to) - Date.now()) / 86400000),
    serial: cert.serialNumber,
    fingerprint: cert.fingerprint256?.slice(0, 40) + '...',
    alt_names: cert.subjectaltname?.split(',').slice(0, 5).map(s => s.trim()).join(', ') || '—',
  };

  if (opts.json) { console.log(JSON.stringify(info, null, 2)); return; }

  const status = info.days_left > 30 ? '\x1b[32m✓ Valid\x1b[0m' :
                 info.days_left > 0 ? '\x1b[33m⚠ Expiring soon\x1b[0m' : '\x1b[31m✗ Expired\x1b[0m';

  console.log(heading(`SSL: ${host}`));
  console.log(table([
    ['Status', status],
    ['Subject', info.subject],
    ['Issuer', info.issuer],
    ['Valid From', info.valid_from],
    ['Valid To', `${info.valid_to} (${info.days_left} days left)`],
    ['SANs', info.alt_names],
    ['Serial', info.serial],
  ]));
}
