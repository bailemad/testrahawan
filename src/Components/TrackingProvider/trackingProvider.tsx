import {
  ITrackingContext,
  ITrackingContextProps,
} from '@/Interfaces/trackingContext';
import { GoogleAnalyticsProvider } from '@/Utils/Reusable/googleAnalyticsProvider';
import React, { useContext, useState } from 'react';
import { SettingsContext } from '../SettingsProvider/settingsProvider';

export const TrackingContext = React.createContext<ITrackingContext>({
  activateMatomo: false,
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setActivation: (value: React.SetStateAction<boolean>) => {},
});

export const TrackingProvider: React.FC<ITrackingContextProps> = ({
  initalActivation,
  children,
}) => {
  //console.log({ initalActivation });
  const [activate, setActivation] = useState(initalActivation);
  const { env } = useContext(SettingsContext);
  return (
    <TrackingContext.Provider
      value={{ activateMatomo: activate, setActivation }}
    >
      {activate ? (
        <GoogleAnalyticsProvider
          urlBase="https://webbanalys.digg.se"
          measurementId={
            env.GA_MEASUREMENT_ID.length > 0 ? env.GA_MEASUREMENT_ID : ''
          }
        >
          {children}
        </GoogleAnalyticsProvider>
      ) : (
        <>{children}</>
      )}
    </TrackingContext.Provider>
  );
};
