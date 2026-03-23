import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://public@example.ingest.sentry.io/1",
  tracesSampleRate: 1,
  debug: false,
});
