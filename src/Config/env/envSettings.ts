export abstract class EnvSettings {
  abstract ENTRYSCAPE_DATASETS_PATH: string;
  abstract ENTRYSCAPE_SPECS_PATH: string;
  abstract ENTRYSCAPE_TERMS_PATH: string;
  abstract ENTRYSCAPE_ORG_STATS_URL: string;
  abstract ENTRYSCAPE_THEME_STATS_URL: string;
  abstract ENTRYSCAPE_THEME_STATS_URL_EN: string;

  abstract ENTRYSCAPE_CONCEPT_STATS_URL: string;
  abstract ENTRYSCAPE_HISTORY_STATS_URL: string;

  abstract ENTRYSCAPE_SITEMAP_JSON_URL: string;

  abstract ENTRYSCAPE_BLOCKS_URL: string;

  abstract ENTRYSCAPE_OPENDATA_SV_URL: string;

  abstract ENTRYSCAPE_OPENDATA_EN_URL: string;

  abstract CONTENTBACKEND_SITEURL: string;

  abstract CONTENTBACKEND_GRAPHAPI: string;

  abstract CANONICAL_URL: string;

  abstract GA_MEASUREMENT_ID: string;

  abstract FIREBASE_API_KEY: string;
  abstract FIREBASE_AUTH_DOMAIN: string;
  abstract FIREBASE_DATABASE_URL: string;
  abstract FIREBASE_PROJECT_ID: string;
  abstract FIREBASE_STORAGE_BUCKET: string;
  abstract FIREBASE_MESSAGING_SENDER_ID: string;
  abstract FIREBASE_APP_ID: string;
  abstract FIREBASE_MEASUREMENT_ID: string;

  abstract envName: string;
}
