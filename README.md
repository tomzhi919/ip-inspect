# ip-inspect

Fast IP & network intelligence CLI — **zero dependencies**, Node.js built-in modules only.

## Install

```bash
npx ip-inspect
# or
npm install -g ip-inspect
```

## Usage

```bash
ip-inspect myip              # Your public IP + geo info
ip-inspect lookup 8.8.8.8   # Lookup any IP
ip-inspect dns google.com   # DNS records
ip-inspect scan example.com # Quick port scan
ip-inspect ssl github.com   # SSL certificate check
ip-inspect ping cf.com      # TCP latency test
```

### JSON output

```bash
ip-inspect myip --json
ip-inspect dns example.com -j
```

## Commands

| Command | Description |
|---------|-------------|
| `myip` | Show your public IP with geolocation, ISP, timezone |
| `lookup <ip>` | Lookup any IP address details |
| `dns <domain>` | Query A, AAAA, MX, TXT, NS, CNAME, SOA records |
| `scan <host>` | TCP scan of 19 common ports |
| `ssl <host>` | SSL cert subject, issuer, expiry, SANs |
| `ping <host>` | 5-probe TCP ping with min/avg/max stats |

## Features

- ⚡ Zero dependencies — only Node.js built-in modules
- 🌍 IP geolocation via ipinfo.io (free, no key needed)
- 🔒 SSL certificate inspection
- 🔍 DNS record enumeration
- 📡 TCP port scanning
- 🏓 Latency measurement
- 📋 JSON output for scripting

## Requirements

Node.js 18+

## License

MIT
