import { firebaseAuth } from '@/Config/firebase';
import { UserCredential, AuthProvider, signInWithPopup } from 'firebase/auth';

export const SignInWithSocialMedia = (provider: AuthProvider) =>
  new Promise<UserCredential>((resolve, reject) => {
    signInWithPopup(firebaseAuth, provider)
      .then((result) => resolve(result))
      .catch((error) => reject(error));
  });
