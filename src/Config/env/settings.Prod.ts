import { EnvSettings } from './envSettings';

export class Settings_Prod extends EnvSettings {
  ENTRYSCAPE_DATASETS_PATH = 'admin.rahawan.eg';
  ENTRYSCAPE_SPECS_PATH = 'editera.rahawan.eg';
  ENTRYSCAPE_TERMS_PATH = 'editera.rahawan.eg';
  ENTRYSCAPE_ORG_STATS_URL = 'https://admin.rahawan.eg/charts/orgData.json';
  ENTRYSCAPE_THEME_STATS_URL = 'https://admin.rahawan.eg/charts/themeData.json';
  ENTRYSCAPE_THEME_STATS_URL_EN =
    'https://admin.rahawan.eg/charts/themeData_en.json';

  ENTRYSCAPE_CONCEPT_STATS_URL =
    'https://editera.rahawan.eg/stats/entityData.json';
  ENTRYSCAPE_HISTORY_STATS_URL =
    'https://admin.rahawan.eg/stats/historyData.json';

  ENTRYSCAPE_BLOCKS_URL =
    'https://static.cdn.entryscape.com/blocks/0.20/app.js';

  ENTRYSCAPE_OPENDATA_SV_URL =
    'https://static.entryscape.com/blocks/0.20/ext/opendata-ar.js';
  ENTRYSCAPE_OPENDATA_EN_URL =
    'https://static.entryscape.com/blocks/0.20/ext/opendata-en.js';

  ENTRYSCAPE_SITEMAP_JSON_URL = 'https://admin.rahawan.eg/sitemap.json';

  CONTENTBACKEND_SITEURL = '*www.rahawan.*';

  CONTENTBACKEND_GRAPHAPI = 'https://rahawan-graphproxy.azurewebsites.net';

  CANONICAL_URL = 'https://www.rahawan.eg';

  GA_MEASUREMENT_ID = 'G-4WM5E1K8QS';

  envName = 'prod';

  public constructor() {
    super();
  }
}
