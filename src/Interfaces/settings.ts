import { EnvSettings } from '@/Config/env/envSettings';
import { SettingsUtil } from '@/Config/env/settingsUtil';
import { MenuItem } from '@/Utils/Function/treeUtils';

export interface ISettingsProviderProps {
  applicationUrl: string;
}

export interface IMenuRoutes {
  id: string;
  title: string;
  segment: string;
  parentId: string;
}

export interface ISettings {
  env: EnvSettings;
  noScriptContent: string | null;
  mainmenu?: MenuItem[] | null;
  footermenu?: MenuItem[] | null;
}
