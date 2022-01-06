import React from 'react';
import { ISettings, ISettingsProviderProps } from '@/Interfaces/settings';
import { SettingsUtil } from '@/Config/env/settingsUtil';
import { MenuItem, createNavigationTree } from '@/Utils/Function/treeUtils';

const MENUS: Array<string> = ['Apple', 'Orange', 'Banana'];

const defaultSettings: ISettings = {
  noScriptContent: '',
  env: SettingsUtil.getDefault(),
};
export const SettingsContext = React.createContext<ISettings>(defaultSettings);

export const SettingsProvider: React.FC<ISettingsProviderProps> = ({
  applicationUrl,
  children,
}) => {
  if (applicationUrl) defaultSettings.env = SettingsUtil.create(applicationUrl);

  return (
    <SettingsContext.Provider
      value={{
        env: defaultSettings.env,
        noScriptContent: defaultSettings.noScriptContent,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};
