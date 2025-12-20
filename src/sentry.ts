// Optional Sentry initialization placeholder.
// Configure by setting SENTRY_DSN in your environment and calling `initSentry()` from your entry file.
// import * as Sentry from '@sentry/browser';

export function initSentry() {
    // const dsn = import.meta.env.VITE_SENTRY_DSN || process.env.SENTRY_DSN;
    // if (!dsn) return;
    // Sentry.init({ dsn, release: import.meta.env.VITE_APP_VERSION || undefined });
    console.log('Sentry not configured. Set VITE_SENTRY_DSN to enable error tracking.');
}
