#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { myip } from './commands/myip.js';
import { lookup } from './commands/lookup.js';
import { portscan } from './commands/portscan.js';
import { sslcheck } from './commands/sslcheck.js';
import { dnsquery } from './commands/dns.js';
import { ping } from './commands/ping.js';

const HELP = `
\x1b[1m\x1b[36mip-inspect\x1b[0m — Fast IP & network intelligence CLI

\x1b[33mUsage:\x1b[0m
  ip-inspect <command> [options]

\x1b[33mCommands:\x1b[0m
  myip              Show your public IP with geo/ISP info
  lookup <ip>       Lookup any IP address
  dns <domain>      DNS records for a domain
  scan <host>       Quick port scan (common ports)
  ssl <host>        Check SSL certificate details
  ping <host>       Latency test (TCP ping)

\x1b[33mOptions:\x1b[0m
  -h, --help        Show this help
  -v, --version     Show version
  -j, --json        Output as JSON

\x1b[33mExamples:\x1b[0m
  ip-inspect myip
  ip-inspect lookup 8.8.8.8
  ip-inspect dns google.com
  ip-inspect scan example.com
  ip-inspect ssl github.com
  ip-inspect ping cloudflare.com
`;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    help: { type: 'boolean', short: 'h' },
    version: { type: 'boolean', short: 'v' },
    json: { type: 'boolean', short: 'j' },
  },
});

if (values.version) { console.log('1.0.0'); process.exit(0); }
if (values.help || positionals.length === 0) { console.log(HELP); process.exit(0); }

const [cmd, ...args] = positionals;
const opts = { json: values.json };

try {
  switch (cmd) {
    case 'myip': await myip(opts); break;
    case 'lookup': await lookup(args[0], opts); break;
    case 'dns': await dnsquery(args[0], opts); break;
    case 'scan': await portscan(args[0], opts); break;
    case 'ssl': await sslcheck(args[0], opts); break;
    case 'ping': await ping(args[0], opts); break;
    default: console.error(`Unknown command: ${cmd}`); console.log(HELP); process.exit(1);
  }
} catch (e) {
  console.error(`\x1b[31mError:\x1b[0m ${e.message}`);
  process.exit(1);
}
