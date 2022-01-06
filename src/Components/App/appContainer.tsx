import React, { useContext } from 'react';
//import './App.css';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { CookieBanner } from '../CookieBanner';
import { QueryParamProvider } from '../QueryParamProvider';
import { NoJavaScriptWarning } from '../NoJavaScriptWarning';
import { SettingsContext } from '../SettingsProvider';
import { ErrorBoundary } from '../ErrorBoundary';
import { Footer } from '../Footer';
import { Header } from '../Header';
import i18n from '@/Config/Locale/i18n';
import { getDirection } from '@/Utils/Function';

export interface IAppContainerProps {}
export const MainContent: React.FC<IAppContainerProps> = ({ children }) => {
  return <main>{children}</main>;
};

export const AppContainer: React.FC<IAppContainerProps> = ({ children }) => {
  const location = useLocation();
  const uri = new URLSearchParams(location.search);
  const { env } = useContext(SettingsContext);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const headerRef = React.createRef() as any;
  const setFocus = () => {
    if (headerRef.current) {
      headerRef.current.setFocusOnMenuButton();
    }
  };

  return (
    <>
      <Helmet
        titleTemplate="%s"
        htmlAttributes={{
          lang: i18n.language,
          dir: getDirection(i18n.language),
        }}
      />
      <CookieBanner />
      <QueryParamProvider params={uri}>
        <NoJavaScriptWarning text="" />
        <Header env={env} />
        <ErrorBoundary>
          <MainContent>{children}</MainContent>
        </ErrorBoundary>
        <Footer />
      </QueryParamProvider>
    </>
  );
};
