import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  TwitterAuthProvider,
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Config } from '../Config/config';

initializeApp(Config.firebase);

export const firebaseAuth = getAuth();
export const fireStore = getFirestore();
export const Providers = {
  google: new GoogleAuthProvider(),
  twitter: new TwitterAuthProvider(),
};
