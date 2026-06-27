import { fetch, table, heading } from '../util.js';

export async function myip(opts) {
  const { body } = await fetch('https://ipinfo.io/json');
  const info = JSON.parse(body);

  if (opts.json) { console.log(JSON.stringify(info, null, 2)); return; }

  console.log(heading('Your Public IP'));
  console.log(table([
    ['IP', info.ip],
    ['City', info.city || '—'],
    ['Region', info.region || '—'],
    ['Country', info.country || '—'],
    ['ISP', info.org || '—'],
    ['Timezone', info.timezone || '—'],
    ['Loc', info.loc || '—'],
  ]));
}
