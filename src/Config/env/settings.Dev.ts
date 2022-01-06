import { EnvSettings } from './envSettings';

export class Settings_Dev extends EnvSettings {
  ENTRYSCAPE_DATASETS_PATH = 'admin.dataportal.se';
  // ENTRYSCAPE_DATASETS_PATH="sandbox.admin.dataportal.se"

  ENTRYSCAPE_SPECS_PATH = 'editera.dataportal.se';
  ENTRYSCAPE_TERMS_PATH = 'editera.dataportal.se';
  ENTRYSCAPE_ORG_STATS_URL = 'https://admin.dataportal.se/charts/orgData.json';
  ENTRYSCAPE_THEME_STATS_URL =
    'https://admin.dataportal.se/charts/themeData.json';
  ENTRYSCAPE_THEME_STATS_URL_EN =
    'https://admin.dataportal.se/charts/themeData_en.json';

  ENTRYSCAPE_CONCEPT_STATS_URL =
    'https://editera.dataportal.se/stats/entityData.json';
  ENTRYSCAPE_HISTORY_STATS_URL =
    'https://admin.dataportal.se/stats/historyData.json';

  ENTRYSCAPE_BLOCKS_URL =
    'https://static.cdn.entryscape.com/blocks/0.20/app.js';

  ENTRYSCAPE_OPENDATA_SV_URL =
    'https://static.entryscape.com/blocks/0.20/ext/opendata-sv.js';
  ENTRYSCAPE_OPENDATA_EN_URL =
    'https://static.entryscape.com/blocks/0.20/ext/opendata-en.js';

  ENTRYSCAPE_SITEMAP_JSON_URL = 'https://admin.dataportal.se/sitemap.json';

  CONTENTBACKEND_SITEURL = '*dataportal*';

  //CONTENTBACKEND_GRAPHAPI="https://digg-prod-graphproxy.azurewebsites.net";
  CONTENTBACKEND_GRAPHAPI = 'https://digg-test-graphproxy.azurewebsites.net';
  //CONTENTBACKEND_GRAPHAPI="http://localhost:4444";

  CANONICAL_URL = 'http://localhost:4000';

  GA_MEASUREMENT_ID = 'G-4WM5E1K8QS';

  FIREBASE_API_KEY = 'AIzaSyDI1TU7Szq-2aKenRqssY2x7K7rzeQRhFk';
  FIREBASE_AUTH_DOMAIN = 'firsttestfirebase-285c4.firebaseapp.com';
  FIREBASE_DATABASE_URL =
    'https://firsttestfirebase-285c4-default-rtdb.firebaseio.com';
  FIREBASE_PROJECT_ID = 'firsttestfirebase-285c4';
  FIREBASE_STORAGE_BUCKET = 'firsttestfirebase-285c4.appspot.com';
  FIREBASE_MESSAGING_SENDER_ID = '128386424971';
  FIREBASE_APP_ID = '1:128386424971:web:5831fc1ca89740531b348e';
  FIREBASE_MEASUREMENT_ID = 'G-ENPCSPJSCQ';

  envName = 'dev';

  public constructor() {
    super();
  }
}
