import React, { useContext } from 'react';
import { AppContainer } from '@/Components/App/appContainer';
import { SettingsContext } from './Components/SettingsProvider';
import { Route, Routes } from 'react-router-dom';
import {
  AuthProvider,
  FirestoreProvider,
  StorageProvider,
  useFirebaseApp,
} from 'reactfire';
import { getAuth } from 'firebase/auth';
import { routes } from './Config/Routes/routes';
import { IRoute } from './Interfaces/route';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { AuthRoute } from './Components/AuthContainer';

// eslint-disable-next-line @typescript-eslint/no-empty-interface
export interface IAppProps {}

const App: React.FC<IAppProps> = (props) => {
  //console.log(import.meta.env.VITE_APP_TITLE);
  const { env } = useContext(SettingsContext);
  //const { data, error, loading } = useQuery(ALL_PERSONS); // el resultado es un OBJ
  //console.log(data);
  const firebaseApp = useFirebaseApp();
  const auth = getAuth(firebaseApp);
  const firestoreInstance = getFirestore(firebaseApp);
  const firestorageInstance = getStorage(firebaseApp);
  return (
    <AuthProvider sdk={auth}>
      <FirestoreProvider sdk={firestoreInstance}>
        <StorageProvider sdk={firestorageInstance}>
          <AppContainer>
            <Routes>
              {routes.map((route: IRoute, index) => {
                if (route.protected) {
                  return (
                    <AuthRoute>
                      <Route
                        key={index}
                        path={route.path.toString()}
                        element={<route.component env={env} {...props} />}
                      ></Route>
                    </AuthRoute>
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
