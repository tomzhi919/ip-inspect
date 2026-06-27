import dns from 'node:dns/promises';
import { table, heading } from '../util.js';

export async function dnsquery(domain, opts) {
  if (!domain) throw new Error('Usage: ip-inspect dns <domain>');

  const results = {};
  const types = ['A', 'AAAA', 'MX', 'TXT', 'NS', 'CNAME', 'SOA'];

  await Promise.allSettled(types.map(async (type) => {
    try {
      results[type] = await dns.resolve(domain, type);
    } catch {}
  }));

  if (opts.json) { console.log(JSON.stringify(results, null, 2)); return; }

  console.log(heading(`DNS: ${domain}`));
  for (const type of types) {
    if (!results[type]?.length && !results[type]?.nsname) continue;
    console.log(`  \x1b[33m${type}\x1b[0m`);
    const records = Array.isArray(results[type]) ? results[type] : [results[type]];
    for (const r of records) {
      if (typeof r === 'string') console.log(`    ${r}`);
      else if (r.exchange) console.log(`    ${r.priority} ${r.exchange}`);
      else if (r.nsname) console.log(`    Primary: ${r.nsname} | Admin: ${r.hostmaster}`);
      else if (Array.isArray(r)) console.log(`    ${r.join(' ')}`);
      else console.log(`    ${JSON.stringify(r)}`);
    }
  }
}
