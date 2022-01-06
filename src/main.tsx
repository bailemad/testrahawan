import './Scss/mdb-react.styles.scss';
//import './Scss/style.scss';

import ReactDOM from 'react-dom';
import { BrowserRouter as Router } from 'react-router-dom';
//import './Components/App/index.css';
import { HelmetProvider } from 'react-helmet-async';
import { SettingsProvider } from './Components/SettingsProvider';
import { LocalStoreProvider } from './Components/LocalStoreProvider';
import { TrackingProvider } from './Components/TrackingProvider';
import { I18nextProvider } from 'react-i18next';
import { Config } from './Config/config';

//import { I18IntlProvider } from './Components/i18n/i18IntlProvider';
// import i18n from '@/Services/i18n';
import App from './App';
import i18n from './Config/Locale/i18n';
import {
  ApolloClient,
  ApolloProvider,
  from,
  HttpLink,
  InMemoryCache,
} from '@apollo/react-hooks';
import { FirebaseAppProvider } from 'reactfire';

const GetCookiesAccepted = () => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const store = JSON.parse(localStorage.getItem('ober-store')!);
    return store ? store.cookiesAccepted == true : false;
  } catch {
    console.error('Could not parse ober-store');
    return false;
  }
};
const httpLink = new HttpLink({
  uri: 'https://48p1r2roz4.sse.codesandbox.io/',
});
// const errorLink = onError(({ graphQLErrors, networkError }) => {
//   if (graphQLErrors)
//     graphQLErrors.forEach(({ message, locations, path }) =>
//       console.log(
//         `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`,
//       ),
//     );
//   if (networkError) console.log(`[Network error]: ${networkError}`);
// });

const client = new ApolloClient({
  // Apollo has a cache to synchronize the changes you make in that cache,
  // but you have to configure it because otherwise it will
  cache: new InMemoryCache(),

  // where we want to link
  link: httpLink,
});

ReactDOM.render(
  <I18nextProvider i18n={i18n}>
    <FirebaseAppProvider firebaseConfig={Config.firebase}>
      <ApolloProvider client={client}>
        <SettingsProvider
          applicationUrl={
            typeof window !== 'undefined' ? window.location.href : ''
          }
        >
          <TrackingProvider initalActivation={GetCookiesAccepted()}>
            <HelmetProvider>
              <LocalStoreProvider>
                <Router>
                  <App />
                </Router>
              </LocalStoreProvider>
            </HelmetProvider>
          </TrackingProvider>
        </SettingsProvider>
      </ApolloProvider>
    </FirebaseAppProvider>
  </I18nextProvider>,
  document.getElementById('root'),
);
