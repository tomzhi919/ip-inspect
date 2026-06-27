import net from 'node:net';
import dns from 'node:dns/promises';
import { heading } from '../util.js';

function tcpPing(host, port = 443) {
  return new Promise((resolve) => {
    const start = performance.now();
    const sock = new net.Socket();
    sock.setTimeout(3000);
    sock.on('connect', () => { sock.destroy(); resolve(performance.now() - start); });
    sock.on('timeout', () => { sock.destroy(); resolve(-1); });
    sock.on('error', () => { sock.destroy(); resolve(-1); });
    sock.connect(port, host);
  });
}

export async function ping(host, opts) {
  if (!host) throw new Error('Usage: ip-inspect ping <host>');

  const ips = await dns.resolve4(host).catch(() => [host]);
  const target = ips[0] || host;
  const COUNT = 5;

  console.log(heading(`TCP Ping: ${host} (${target}:443)`));
  console.log(`  Sending ${COUNT} probes...\n`);

  const times = [];
  for (let i = 0; i < COUNT; i++) {
    const ms = await tcpPing(target);
    if (ms < 0) { console.log(`  #${i+1}  \x1b[31mtimeout\x1b[0m`); }
    else { times.push(ms); console.log(`  #${i+1}  \x1b[32m${ms.toFixed(1)}ms\x1b[0m`); }
  }

  if (times.length === 0) { console.log('\n  All probes timed out.'); return; }

  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  const min = Math.min(...times);
  const max = Math.max(...times);

  const stats = { min: +min.toFixed(1), max: +max.toFixed(1), avg: +avg.toFixed(1), loss: `${((COUNT - times.length) / COUNT * 100).toFixed(0)}%` };
  if (opts.json) { console.log(JSON.stringify(stats, null, 2)); return; }

  console.log(`\n  \x1b[90mmin/avg/max = ${min.toFixed(1)}/${avg.toFixed(1)}/${max.toFixed(1)} ms | loss: ${stats.loss}\x1b[0m`);
}
