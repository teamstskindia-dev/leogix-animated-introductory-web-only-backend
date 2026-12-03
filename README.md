# Leogix — animated introductory website (backend)

NestJS 12 REST API for the Leogix website. The frontend lives in the companion repo
**leogix-animated-introductory-web** (Next.js).

## Run

```bash
npm install
cp .env.example .env
npm run start:dev        # http://localhost:4221/api
```

Production: `npm run build && npm start`.

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `4221` | port the API listens on |
| `CORS_ORIGINS` | `http://localhost:4220` | comma-separated origins allowed to call the API |
| `CONTACTS_FILE` | `data/contacts.json` | where contact requests are stored |

## Endpoints (prefix `/api`)

| Method | Path | Purpose |
|---|---|---|
| GET  | `/health` | liveness check |
| GET  | `/content` | all homepage copy + products |
| GET  | `/products`, `/products/:slug` | Leogix Sales / Ask / Support |
| POST | `/contact` | "Talk to us" form: validated, rate-limited (5/min/IP), honeypot-protected, saved to `CONTACTS_FILE` |
