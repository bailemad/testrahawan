import { EnvSettings } from './envSettings';

export class Settings_Dev extends EnvSettings {
  ENTRYSCAPE_DATASETS_PATH = 'admin.rahawan.eg';

  ENTRYSCAPE_SPECS_PATH = 'editera.rahawan.eg';
  ENTRYSCAPE_TERMS_PATH = 'editera.rahawan.eg';
  ENTRYSCAPE_ORG_STATS_URL = 'https://admin.rahawan.ef/charts/orgData.json';
  ENTRYSCAPE_THEME_STATS_URL = 'https://admin.rahawan.eg/charts/themeData.json';
  ENTRYSCAPE_THEME_STATS_URL_EN =
    'https://admin.rahawan.se/charts/themeData_en.json';

  ENTRYSCAPE_CONCEPT_STATS_URL =
    'https://editera.rahawan.se/stats/entityData.json';
  ENTRYSCAPE_HISTORY_STATS_URL =
    'https://admin.rahawan.se/stats/historyData.json';

  ENTRYSCAPE_BLOCKS_URL =
    'https://static.cdn.entryscape.com/blocks/0.20/app.js';

  ENTRYSCAPE_OPENDATA_SV_URL =
    'https://static.entryscape.com/blocks/0.20/ext/opendata-ar.js';
  ENTRYSCAPE_OPENDATA_EN_URL =
    'https://static.entryscape.com/blocks/0.20/ext/opendata-en.js';

  ENTRYSCAPE_SITEMAP_JSON_URL = 'https://admin.rahawan.eg/sitemap.json';

  CONTENTBACKEND_SITEURL = '*rahawan*';

  //CONTENTBACKEND_GRAPHAPI="https://digg-prod-graphproxy.azurewebsites.net";
  CONTENTBACKEND_GRAPHAPI = 'https://digg-test-graphproxy.azurewebsites.net';
  //CONTENTBACKEND_GRAPHAPI="http://localhost:4444";

  CANONICAL_URL = 'http://localhost:4000';

  GA_MEASUREMENT_ID = 'G-4WM5E1K8QS';

  envName = 'dev';

  public constructor() {
    super();
  }
}
