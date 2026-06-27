import { fetch, table, heading } from '../util.js';

export async function lookup(ip, opts) {
  if (!ip) throw new Error('Usage: ip-inspect lookup <ip>');
  const { body } = await fetch(`https://ipinfo.io/${ip}/json`);
  const info = JSON.parse(body);

  if (opts.json) { console.log(JSON.stringify(info, null, 2)); return; }

  console.log(heading(`Lookup: ${ip}`));
  console.log(table([
    ['IP', info.ip],
    ['Hostname', info.hostname || '—'],
    ['City', info.city || '—'],
    ['Region', info.region || '—'],
    ['Country', info.country || '—'],
    ['ISP', info.org || '—'],
    ['Timezone', info.timezone || '—'],
    ['Loc', info.loc || '—'],
  ]));
}
