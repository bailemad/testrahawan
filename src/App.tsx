import React, { useContext } from 'react';
//import './Components/App/App.css';
import { AppContainer } from '@/Components/App/appContainer';
//import { Tst } from '@/Components/App/tst';
import { SettingsContext } from './Components/SettingsProvider';
import { Route, Routes } from 'react-router-dom';
import { StartPage } from './Pages/StartPage';
import { gql, useQuery } from '@apollo/react-hooks';
import {
  AuthProvider,
  FirestoreProvider,
  StorageProvider,
  useFirebaseApp,
  useInitFirestore,
} from 'reactfire';
import { getAuth } from 'firebase/auth';
import { AboutPage } from './Pages/AboutPage';
import { routes } from './Config/Routes/routes';
import { IRoute } from './Interfaces/route';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface IAppProps {}
//peticiones a nuestro graphql
// const ALL_PERSONS = gql`
//   query GetRates {
//     rates(currency: "USD") {
//       currency
//     }
//   }
// `;
const App: React.FC<IAppProps> = (props) => {
  //console.log(import.meta.env.VITE_APP_TITLE);
  const { env } = useContext(SettingsContext);
  //const { data, error, loading } = useQuery(ALL_PERSONS); // el resultado es un OBJ
  //console.log(data);
  const firebaseApp = useFirebaseApp();
  const auth = getAuth(firebaseApp);
  const firestoreInstance = getFirestore(firebaseApp);
  const firestorageInstance = getStorage(firebaseApp);
  // const { status, data: firestoreInstance } = useInitFirestore(
  //   async (firebaseApp) => {
  //     const isDev = true;
  //     const firestoreInit = getFirestore(firebaseApp);
  //     //   await enableIndexedDbPersistence(firestoreInit);
  //     //   if (isDev) connectFirestoreEmulator(firestoreInit, 'localhost', 8080);
  //     //await enableIndexedDbPersistence(db);
  //     return firestoreInit;
  //   },
  //   // { suspense: false },
  // );
  return (
    <AuthProvider sdk={auth}>
      <FirestoreProvider sdk={firestoreInstance}>
        <StorageProvider sdk={firestorageInstance}>
          <AppContainer>
            <Routes>
              {routes.map((route: IRoute, index) => {
                if (route.protected) {
                  return (
                    <Route
                      key={index}
                      path={route.path.toString()}
                      element={<route.component env={env} {...props} />}
                    ></Route>
                  );
                } else {
                  return (
                    <Route
                      key={index}
                      path={route.path.toString()}
                      element={<route.component env={env} {...props} />}
                    ></Route>
                  );
                }
              })}
            </Routes>
          </AppContainer>
        </StorageProvider>
      </FirestoreProvider>
    </AuthProvider>
  );
};

export default App;
