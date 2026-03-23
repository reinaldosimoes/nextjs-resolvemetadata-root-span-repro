import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("../sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("../sentry.edge.config");
  }
}

export const onRequestError = (...args: unknown[]) => {
  const captureRequestError = (
    Sentry as { captureRequestError?: (...params: unknown[]) => unknown }
  ).captureRequestError;

  if (typeof captureRequestError === "function") {
    return captureRequestError(...args);
  }
};
