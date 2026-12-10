/**
 * Runtime configuration shared by every build.
 *
 * `apiBaseUrl` is a relative path: in development the Angular dev server
 * forwards it to the Quarkus backend (see proxy.conf.json); in production the
 * frontend is expected to be served behind a reverse proxy that does the same.
 */
export const environment = {
  apiBaseUrl: '/api',
};
