// TODO: Replace the following with your app's Firebase project configuration
const parseBoolean = (
  value: string | boolean | undefined,
  defaultValue: boolean,
) => {
  if (typeof value === 'undefined') {
    return defaultValue;
  }
  if (typeof value === 'boolean') {
    return value;
  }
  switch (value.toLowerCase().trim()) {
    case 'true':
    case 'yes':
    case '1':
      return true;
    case 'false':
    case 'no':
    case '0':
      return false;
    default:
      return defaultValue;
  }
};
export const Config = {
  isDev: import.meta.env.DEV,
  firebase: {
    apiKey: import.meta.env.VITE_APP_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_APP_FIREBASE_AUTH_DOMAIN,
    databaseURL: import.meta.env.VITE_APP_FIREBASE_DATABASE_URL,
    projectId: import.meta.env.VITE_APP_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_APP_FIREBASE_APP_ID,
    measurementId: import.meta.env.VITE_APP_FIREBASE_MEASUREMENT_ID,
  },
  useEmulators: parseBoolean(
    import.meta.env.VITE_APP_USE_EMULATORS,
    import.meta.env.DEV,
  ),
};
