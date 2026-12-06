# service-portal-bff

> **Fictional service.** This repository is part of a security remediation demo. The company, vehicles, VINs (WMI `ZZZ`), people and secrets in it are all synthetic.

Backend-for-frontend for the dealer service portal: signed-in service advisors see their dealer's vehicles, book service appointments, and download vehicle diagnostic logs.

Owner: Retail & Service Experience (`#retail-service-experience`). TypeScript, Node 20, Fastify, Vitest, in-memory data.

## Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/healthz` | | Liveness |
| GET | `/v1/me` | session | The signed-in advisor |
| GET | `/v1/vehicles/:vin` | session | Vehicle and its appointments (own dealer only) |
| GET | `/v1/appointments` | session | Appointments for the advisor's dealer |
| POST | `/v1/appointments` | session | Book `{vin, slot, reason}` |
| GET | `/v1/vehicles/:vin/logs` | | Diagnostic log files for a vehicle |
| GET | `/v1/vehicles/:vin/logs/:name` | | Download one diagnostic log |

Session tokens are HS256 JWTs with audience `service-portal`, signed with `PORTAL_SESSION_SECRET` (environment or `config/service.env`).

## Development

```sh
make run      # serves on :8085 (PORT, LOG_DIR override)
make test
make lint
make docker
make sec-evidence   # security fix evidence, see security-remediation
```

```sh
curl http://localhost:8085/v1/vehicles/ZZZEV1A27RA000101/logs/gateway.log
```
