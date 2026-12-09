# FuteTrends

FuteTrends is a full-stack MVP for a free points-based prediction game and football narrative radar around Brazilian football signals.

It is not a betting product: there are no odds, deposits, withdrawals, stakes, payouts, or real-money wagering.

## Folder Structure

```text
futetrends/
  backend/   Node.js, Express, MongoDB, Mongoose, JWT auth
  frontend/  React, Vite, React Router, Axios, CSS Modules
```

## Local Setup

1. Install dependencies:

```bash
npm install --prefix backend
npm install --prefix frontend
```

2. Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Update `backend/.env` with `MONGODB_URI`, `JWT_SECRET`, and admin credentials.

4. For a new database only, seed the admin and 2026 markets:

```bash
npm run seed --prefix backend
```

5. Run the API and frontend:

```bash
npm run dev --prefix backend
npm run dev --prefix frontend
```

Frontend: `http://localhost:5173`  
Backend health: `http://localhost:5000/health`

## Admin

Create or update an admin without resetting seed data:

```bash
npm run create-admin --prefix backend
```

Admin users can create, edit, delete, and resolve markets. Resolving a market distributes points to correct predictions and updates user accuracy stats.

To add the Brasileirão 2026 and Libertadores markets without deleting users or votes:

```bash
npm run upsert-markets --prefix backend
```

In production, the protected endpoint `POST /admin/upsert-markets` does the same check when called with the `x-seed-token` header. It skips resolved markets and markets that already have votes.

The API also upserts this season's markets on startup when an admin exists. Existing votes and resolved markets are preserved. The homepage highlights only the Brasileirão 2026 and Libertadores 2026 categories; older markets remain available in user history and admin views.

## Weekly Market Cadence

The public experience prioritizes short-term questions. Publish a new batch every Friday covering the following seven days, and close each question one hour before its related kickoff instead of using one shared weekly deadline.

When updating `backend/src/data/seasonMarkets.js`:

- verify fixtures against an official CBF or CONMEBOL source;
- publish 5 to 10 clear YES/NO questions;
- prioritize Flamengo, Vasco, Fluminense, Botafogo, Corinthians, Palmeiras, São Paulo, and Santos;
- use objective resolution criteria and an official source;
- run `npm run test:markets --prefix backend` and `npm run build --prefix frontend`;
- deploy the backend so startup safely upserts the new titles without changing markets that already have votes.

## API Routes

- `POST /auth/signup`
- `POST /auth/login`
- `GET /auth/verify`
- `GET /api/predictions`
- `GET /api/predictions/:id`
- `POST /api/predictions`
- `PUT /api/predictions/:id`
- `DELETE /api/predictions/:id`
- `PUT /api/predictions/:id/resolve`
- `POST /api/predictions/:id/vote`
- `GET /api/football/intelligence`
- `GET /api/ranking`
- `GET /api/users/me`

## Football Data

FuteTrends uses API-Football for Brazilian football data while keeping the API key on the backend.

Backend environment variables:

- `APIFOOTBALL_API_KEY`: API-Football key from API-SPORTS.
- `APIFOOTBALL_BRAZIL_LEAGUE_IDS`: optional comma-separated list. The app accepts only the supported target competitions: `71` Brasileirão Série A, `73` Copa do Brasil, and `13` Libertadores.
- `APIFOOTBALL_SEASON`: defaults to the current year.
- `APIFOOTBALL_CACHE_TTL_MS`: defaults to `300000` (5 minutes).

The football radar prioritizes Flamengo, Vasco, Fluminense, Botafogo, Corinthians, Palmeiras, São Paulo, and Santos when choosing the most relevant Brazilian fixtures.

If `APIFOOTBALL_API_KEY` is not configured, `/api/football/intelligence` returns a safe development fallback. Simulated matches are hidden from the public homepage so users do not confuse examples with real fixtures.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`: market tests, visibility tests,
dashboard tests and the frontend build must pass before the Render deploy hook runs.
The repository secret `RENDER_DEPLOY_HOOK_URL` holds the existing Render service's
private hook. No approval environment is required. Render's native Auto-Deploy is
off to avoid deploying before tests or starting duplicate builds; GitHub Actions
is the automatic deployment trigger. Netlify keeps its Git-based frontend deploy.
The workflow waits for `/health` to report the pushed commit and checks that the
public API contains the upcoming weekly markets and hides archived markets.

Public market lists automatically hide questions seven days after their deadline,
including from category filters. Expired questions appear as closed immediately.
This does not delete database records, votes or results: user history, direct links
and ranking remain intact. Authenticated admins use `includeArchived=true` to view
all records for resolution and support. This policy runs on every API read and
does not depend on a scheduler, a deploy, or the user's computer remaining on.

### Backend on Render

Create a Render Web Service from `backend`.

- Build command: `npm install`
- Start command: `npm start`
- Environment variables: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_ORIGIN`, optional `APIFOOTBALL_API_KEY`, optional `APIFOOTBALL_CACHE_TTL_MS`

After deployment, run the seed script once from a Render shell or locally against MongoDB Atlas.

### Frontend on Netlify

Create a Netlify site from `frontend`.

- Build command: `npm run build`
- Publish directory: `dist`
- Environment variables: `VITE_API_URL`, optional `VITE_GA_MEASUREMENT_ID`, optional `VITE_META_PIXEL_ID`

Point `futetrends.com` to Netlify and configure the canonical production URL.

## Analytics

Set `VITE_GA_MEASUREMENT_ID` to enable Google Analytics events. Set `VITE_META_PIXEL_ID` to enable Meta Pixel events.

- `page_view`
- `market_opened`
- `vote_submitted`
- `login_completed`
- `sign_up_completed`

Production Netlify variables:

- `VITE_GA_MEASUREMENT_ID`: Google Analytics measurement ID, for example `G-XXXXXXXXXX`.
- `VITE_META_PIXEL_ID`: Meta Pixel ID from Meta Events Manager.
