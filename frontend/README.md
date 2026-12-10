# Hookflow frontend

Angular application built with [PO UI](https://po-ui.io) components and templates.

| Item | Version |
| --- | --- |
| Angular | 21.2 |
| PO UI (`@po-ui/ng-components`, `@po-ui/ng-templates`, `@po-ui/style`) | 21.40.0 |
| Node.js | `^20.19.0 \|\| ^22.12.0 \|\| >=24.0.0` |

> Angular/PO UI 22 require Node.js `^22.22.3`. The 21.x line was chosen so the
> project works on the Node 22 LTS releases that are common today. All
> dependencies are pinned to exact versions (`.npmrc` sets `save-exact=true`).

## Getting started

```bash
cd frontend
npm ci
npm start          # ng serve on http://localhost:4200
```

### API proxy

During development every request to `/api/**` is forwarded by the dev server to
the Quarkus backend on `http://localhost:8080`, with the `/api` prefix removed
(see [`proxy.conf.json`](proxy.conf.json)). For example, `GET /api/hello` reaches
`GET http://localhost:8080/hello`.

Start the backend in another terminal (`cd backend && ./mvnw quarkus:dev`). The
home page shows whether the backend is reachable.

The base URL used by the services lives in
[`src/environments/environment.ts`](src/environments/environment.ts). In
production the app expects a reverse proxy that serves `/api` the same way.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Dev server with the API proxy |
| `npm run build` | Production build into `dist/frontend` |
| `npm test -- --watch=false` | Unit tests (Vitest + jsdom) |

> **Windows:** run the tests from a path with an uppercase drive letter
> (`E:\Hookflow\frontend`, not `e:\...`). A lowercase drive letter makes Vitest
> load two copies of itself and fail with "Vitest failed to find the runner".

## Structure

```
src/app/
  app.ts / app.html      Shell: po-toolbar + po-menu + router-outlet
  app.config.ts          Router, HttpClient and PoHttpRequestModule providers
  app.routes.ts          Lazy routes (home, not-found)
  core/                  Services shared across features (API clients)
  features/home/         Home page (po-page-default + backend status widget)
  features/not-found/    Fallback page for unknown routes
```

The PO UI theme is loaded globally through `angular.json`
(`@po-ui/style/css/po-theme-default.min.css`). PO UI makes the initial bundle
about 3 MB raw (~600 kB transferred), so the production budget is set to warn
at 3.5 MB and fail at 4 MB.
