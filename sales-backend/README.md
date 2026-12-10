# Leogix Sales — backend

NestJS 12 API for the Leogix Sales page (`frontend/sales-frontend` in the Leogix frontend repo).

```bash
npm install
npm run start:dev   # http://localhost:4223/api
```

| Method | Path | Purpose |
|---|---|---|
| GET  | `/api/health` | liveness check |
| GET  | `/api/content` | RI Mode rows, sample calls, industries, plans and FAQ |
| GET  | `/api/plans` | pricing plans (monthly and yearly) |
| POST | `/api/demo-requests` | "Book a demo": validated, rate-limited (5/min/IP), honeypot-protected, saved to `data/demo-requests.json` |

Config (`.env`, see `.env.example`): `PORT`, `CORS_ORIGINS`, `DEMO_REQUESTS_FILE`.
