# hookflow

## Local infrastructure

PostgreSQL and RabbitMQ run locally with Docker Compose ([`docker-compose.yml`](docker-compose.yml)).

```bash
cp .env.example .env        # then change the passwords
docker compose up -d --wait # returns once both services are healthy
```

| Service    | Image                          | Host port (default)                | Volume          |
|------------|--------------------------------|------------------------------------|-----------------|
| PostgreSQL | `postgres:17-alpine`           | `5432`                             | `postgres-data` |
| RabbitMQ   | `rabbitmq:4-management-alpine` | `5672` (AMQP), `15672` (management UI) | `rabbitmq-data` |

- All credentials, the database name, the RabbitMQ vhost and the host ports come from `.env`. `.env` is git-ignored; `.env.example` holds placeholders only. Compose refuses to start if `POSTGRES_PASSWORD` or `RABBITMQ_PASSWORD` is unset.
- If a port is already taken on your machine, change `POSTGRES_PORT`, `RABBITMQ_PORT` or `RABBITMQ_MANAGEMENT_PORT` in `.env`.
- Both services have health checks (`pg_isready` and `rabbitmq-diagnostics check_port_connectivity`); `docker compose ps` shows their status.
- RabbitMQ management UI: http://localhost:15672 (user and password from `.env`).
- `docker compose down` stops the services and keeps the data; `docker compose down -v` also deletes the volumes.

### Testing the infrastructure

```bash
scripts/test-infra.sh
```

The script starts the stack in an isolated Compose project on alternate ports (55432, 55672, 55673), checks that both services become healthy, runs a PostgreSQL query, verifies the RabbitMQ vhost and credentials, and removes the containers and volumes afterwards. It also runs in CI ([`.github/workflows/infra.yml`](.github/workflows/infra.yml)) whenever the Compose setup changes.

## Backend

The Quarkus backend lives in [`backend/`](backend/README.md). To run it in development mode:

```bash
cd backend
./mvnw quarkus:dev
```

See the [backend README](backend/README.md) for endpoints, tests and configuration.

## Frontend

The Angular + PO UI frontend lives in [`frontend/`](frontend/README.md). To run it in development mode (with `/api` proxied to the backend on port 8080):

```bash
cd frontend
npm ci
npm start
```

Then open http://localhost:4200. See the [frontend README](frontend/README.md) for tests, build and versions.
