import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://public@example.ingest.sentry.io/1",
  tracesSampleRate: 1,
  debug: false,
});

export const onRouterTransitionStart = (...args: unknown[]) => {
  const captureRouterTransitionStart = (
    Sentry as { captureRouterTransitionStart?: (...params: unknown[]) => unknown }
  ).captureRouterTransitionStart;

  if (typeof captureRouterTransitionStart === "function") {
    return captureRouterTransitionStart(...args);
  }
};
