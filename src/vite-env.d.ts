/// <reference types="vite/client" />

interface ImportMetaEnv
  extends Readonly<Record<string, string | boolean | undefined>> {
  readonly VITE_APP_TITLE: string;
  readonly VITE_APP_HOST_URL: string;
  readonly VITE_APP_HOST_DOMAIN: string;
  readonly VITE_APP_FIREBASE_API_KEY: string;
  readonly VITE_APP_FIREBASE_AUTH_DOMAIN: string;
  readonly VITE_APP_FIREBASE_DATABASE_URL: string;
  readonly VITE_APP_FIREBASE_PROJECT_ID: string;
  readonly VITE_APP_FIREBASE_STORAGE_BUCKET: string;
  readonly VITE_APP_FIREBASE_MESSAGING_SENDER_ID: string;
  readonly VITE_APP_FIREBASE_APP_ID: string;
  readonly VITE_APP_FIREBASE_MEASUREMENT_ID: string;
  readonly VITE_APP_USE_EMULATORS: string;
  readonly VITE_APP_WEBSITE_URL: string;
  readonly VITE_APP_LOCALHOST_PORT: string;
  readonly VITE_APP_WEBSITE_LOCALHOST_PORT: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
