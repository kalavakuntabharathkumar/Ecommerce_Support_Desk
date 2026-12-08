# SupportDesk

A small ecommerce support ticket platform. Agents can create, assign, filter and update tickets. The API uses JWT authentication and MongoDB.

## Requirements
- Node.js 20+
- MongoDB running locally or a MongoDB Atlas connection string

## Run
```bash
cp .env.example .env
npm install
npm run dev
```
In a second terminal: `cd client && npm install && npm run dev`. The API listens on `http://localhost:4000`; Vite serves the UI on `http://localhost:5173`.

Create an initial agent using `POST /api/auth/register` with `{ "name":"Support Agent", "email":"agent@example.com", "password":"Password123!", "role":"agent" }`. Registration is intentionally open for this demo; restrict it to administrators before production use.

## API
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET /api/tickets` (cursor pagination and status/priority filters)
- `POST /api/tickets`
- `GET /api/tickets/:id`
- `PATCH /api/tickets/:id`
- `PATCH /api/tickets/:id/assign`
- `GET /api/agents`
- `GET /api/health`

The ticket listing index is defined in `src/models/Ticket.ts`. The query uses `_id` as a stable cursor. Run tests with `npm test`.

## Environment
See `.env.example`. Never commit real credentials.
