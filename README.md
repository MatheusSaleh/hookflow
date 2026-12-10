# hookflow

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
