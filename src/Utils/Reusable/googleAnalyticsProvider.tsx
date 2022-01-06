import React, { useEffect } from 'react';
import ReactGA from 'react-ga4';
import { useLocation } from 'react-router-dom';

export interface IGAProps {
  urlBase: string;
  measurementId: string;
}

export const GoogleAnalyticsProvider: React.FC<IGAProps> = ({
  urlBase,
  measurementId,
  children,
}) => {
  const community = '/datalandsbyen';
  const { pathname, search } = window.location;
  const { hostname } = location;

  const isDatafabrikken = [urlBase].includes(hostname);
  const isCommunity = pathname.includes(community);

  const configureAnalytics = () => {
    const trackingIds = [];
    if (isDatafabrikken) {
      trackingIds.push(measurementId);
    }
    if (isCommunity) {
      trackingIds.push(measurementId);
    }
    //console.log(measurementId);
    if (trackingIds.length > 0) {
      ReactGA.initialize(
        trackingIds.map((trackingId) => ({
          trackingId,
        })),
        { gaOptions: { anonymizeIp: true } },
      );
    }
  };
  const registerPageView = () => {
    if (isDatafabrikken) {
      const page = `${pathname}${search}`;
      console.log(page);
      ReactGA.set({ page });
      ReactGA.send({ hitType: 'pageview', page: page });
    }
  };

  useEffect(() => {
    configureAnalytics();
    setTimeout(registerPageView, 1000);
  }, [pathname, search]);
  return <>{children}</>;
};
