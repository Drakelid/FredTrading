
  # Trading Bot Platform

  This is a code bundle for Trading Bot Platform. The original project is available at https://www.figma.com/design/1HAXJI1qstujliVy52I3X4/Trading-Bot-Platform.

  ## Running the code

  Run `npm i` to install the dependencies.

Create a `.env` file containing:

```
VITE_API_URL=http://localhost:4000
```

Run `npm run dev` to start the development server.

 > The frontend relies on the companion backend under `server/`. Start both services to see live data.

## Running with Docker

To run the entire stack (frontend, backend, worker, Postgres, Redis) in containers:

1. Ensure Docker and Docker Compose are installed.
2. From the repository root, build and start the services:

   ```bash
   docker compose up --build
   ```

3. Access the app at [http://localhost:5173](http://localhost:5173). The API is published at [http://localhost:4000](http://localhost:4000).

Use `docker compose down` to stop the containers. Data persists in the `postgres-data` volume between runs.

The backend container automatically runs database migrations and seeds demo data (including the `demo@tradingbot.com / DemoPass123` account) on startup.

The backend exposes CORS to `http://localhost:5173` by default. To allow additional origins, set `CORS_ORIGINS` (comma-separated) in `server/.env` or via Docker environment overrides.

## Deploying to Vercel

This repository can also be deployed to Vercel:

1. Copy the new `vercel.json` and `api/index.ts` (already in the repo) to your deployment.
2. Set the required environment variables in the Vercel project (`DATABASE_URL`, `REDIS_URL`, `JWT_SECRET`, `CORS_ORIGINS`, etc.).
3. Ensure your database and Redis are reachable from Vercel (Vercel does not host them for you).
4. Run `vercel` (or push via Git) – the `vercel-build` script builds the frontend and compiles the backend (`server/dist`).
5. The frontend will be served from the Vercel static build while `/api/*` routes are routed to the Express app via the serverless function defined in `api/index.ts`.

> Note: Socket.IO/websocket features are not available in Vercel serverless functions. The REST API will work, but real-time channels should be hosted on a separate service if needed.
  
