# Hookflow Backend

Java 21 + [Quarkus](https://quarkus.io/) 3.40 LTS backend, built with Maven.

## Requirements

- Java 21 (for example Temurin 21). Check with `java -version`.
- No Maven installation is needed: the project ships the Maven wrapper (`mvnw` / `mvnw.cmd`).

## Run in development mode

From this `backend/` directory:

```bash
./mvnw quarkus:dev
```

On Windows (PowerShell / cmd):

```powershell
.\mvnw.cmd quarkus:dev
```

The server starts on <http://localhost:8080>. Dev mode enables live reload.

## Endpoints

| Method | Path      | Description                                  |
| ------ | --------- | -------------------------------------------- |
| GET    | `/hello`  | Returns `{"message":"Hello from Hookflow"}`  |
| POST   | `/hello`  | Body `{"name":"Hookflow"}` returns a greeting for that name; a blank name is rejected with `400` |
| GET    | `/openapi` | OpenAPI document (also at `/openapi?format=json`) |

Example:

```bash
curl http://localhost:8080/hello
curl -X POST -H "Content-Type: application/json" -d '{"name":"Hookflow"}' http://localhost:8080/hello
```

## Tests

```bash
./mvnw test
```

This runs the smoke tests in `GreetingResourceTest`, which boot the
application with the `test` profile (port `8081`) and verify the
`/hello` and `/openapi` endpoints.

## Configuration and profiles

Configuration lives in `src/main/resources/application.properties`:

- Default and `%dev`: HTTP port `8080`.
- `%test`: HTTP test port `8081`.

No credentials are committed. Supply secrets through environment
variables (for example `HOOKFLOW_API_KEY`) or a local, unversioned
`.env` file (already covered by `.gitignore`).

## Packaging

```bash
./mvnw package
java -jar target/quarkus-app/quarkus-run.jar
```
