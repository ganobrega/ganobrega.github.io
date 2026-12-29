/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_API_URL?: string;
  readonly PUBLIC_CHAT_API_URL?: string;
  readonly PUBLIC_POSTHOG_PROJECT_TOKEN?: string;
  readonly PUBLIC_POSTHOG_HOST?: string;
}

interface Window {
  posthog?: {
    capture(event: string, properties?: Record<string, unknown>): void;
    captureException(error: unknown, properties?: Record<string, unknown>): void;
    // Ausente até o array.js carregar: chame como window.posthog?.logger?.
    logger?: {
      info(body: string, attributes?: Record<string, unknown>): void;
      warn(body: string, attributes?: Record<string, unknown>): void;
    };
  };
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
