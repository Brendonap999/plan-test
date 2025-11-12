## Near Earth Objects Analysis Application

This application analyzes Near Earth Objects (NEOs) data from NASA's API and provides insights through visualizations and analysis.

### Features

- Import NEO data from NASA's API.
- Analyze NEOs based on various criteria.
- Visualize data using charts and tables.

### Setup Instructions

## Local development with Docker

1. Copy the backend environment template and update credentials if you have not already:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Populate the root `.env` with real values for `APP_KEY`, `NASA_API_KEY`, and optionally override `VITE_API_BASE_URL`. The defaults target `http://localhost:8000/api`.
3. Build and start all services:
   ```bash
   docker compose up --build
   ```
4. The services expose:
   - API: http://localhost:8000
   - Frontend: http://localhost:3000
   - MySQL: localhost:3307 (user/password from `.env`)

The compose file installs dependencies, runs migrations automatically, keeps the containers updated with your local source through bind mounts. If you rotate the `APP_KEY`, update both `backend/.env` and the root `.env` so Laravel can boot inside Docker without regenerating keys.

NOTE: Scheduler not included in the docker services. You will need to run the following command executed by a cron job in a separate terminal to start the scheduler:

```bash
docker compose exec backend php artisan schedule:work
```
