import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, useSigninCheck } from 'reactfire';
import { signInWithEmailAndPassword, AuthProvider } from 'firebase/auth';
import { MDBValidation, MDBInput, MDBBtn, MDBIcon } from 'mdb5-design-system';
import { Providers } from '@/Config/firebase';
import { SignInWithSocialMedia } from '@/Modules';
import { AuthCon } from '.';
import { ErrorText } from '../Error/errorText';
import i18n from '@/Config/Locale/i18n';
import { fixLangPagePath } from '@/Utils/Function';

export const Login = () => {
  const [authenticating, setAuthenticating] = useState<boolean>(false);
  // User State
  const [user, setUser] = useState({
    email: '',
    password: '',
    error: '',
  });
  // onChange function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (e: React.ChangeEvent<any>) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
      error: '',
    });
  };
  const navigate = useNavigate();
  const auth = useAuth();
  const signInEmailAndPassword = async (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    // console.log(password);
    await signInWithEmailAndPassword(auth, user.email, user.password)
      .then((result) => {
        //logging.info(result);
        if (!result.user.emailVerified) {
          setUser({
            ...user,
            error: 'Please verify your email before to continue',
          });
          auth.signOut();
        } else {
          navigate(`/`);
        }
        // return <Navigate to="/" />;
      })
      .catch((error) => {
        //logging.error(error);
        setUser({
          ...user,
          error: error.message,
        });
      });
  };

  const signInSocialMedia = async (prodvier: AuthProvider) => {
    if (user.error !== '')
      setUser({
        ...user,
        error: '',
      });

    SignInWithSocialMedia(prodvier)
      .then((result) => {
        //logging.info(result);

        navigate(`/`);
      })
      .catch((error) => {
        //logging.error(error);
        setUser({
          ...user,
          error: error.message,
        });
      });
  };
  return (
    <AuthCon header="Login">
      <MDBValidation className="row g-3" noValidate>
        <MDBInput
          label={`${i18n.t('pages|loginpage|email-label')}`}
          id="email"
          type="email"
          name="email"
          value={user.email}
          onChange={handleChange}
          size="lg"
          required
          validation={`${i18n.t('pages|loginpage|email-validation')}`}
          invalid
        />

        <MDBInput
          autoComplete="new-password"
          label={`${i18n.t('pages|loginpage|password-label')}`}
          type="password"
          name="password"
          id="password"
          onChange={handleChange}
          value={user.password}
          size="lg"
          required
          validation={`${i18n.t('pages|loginpage|password-validation')}`}
          invalid
        />
        <div className="d-grid gap-2 d-md-block">
          <MDBBtn
            disabled={authenticating}
            active
            color="secondary"
            onClick={signInEmailAndPassword}
          >
            {i18n.t('pages|loginpage|signin-btn-text')}
          </MDBBtn>
        </div>
      </MDBValidation>
      <small>
        <p className="m-1 text-center">
          {i18n.t('pages|loginpage|register-label')}{' '}
          <Link
            to={fixLangPagePath(i18n.language, i18n.t('routes|register|path'))}
          >
            {i18n.t('pages|loginpage|register-btn-text')}
          </Link>
        </p>
        <p className="m-1 text-center">
          <Link
            to={fixLangPagePath(i18n.language, i18n.t('routes|forget|path'))}
          >
            {i18n.t('pages|loginpage|forget-btn-text')}
          </Link>
        </p>
      </small>

      <ErrorText error={user.error} />
      <hr className="bg-info m-3" />
      <MDBBtn
        disabled={authenticating}
        color="success"
        onClick={() => signInSocialMedia(Providers.google)}
        style={{ backgroundColor: '#dd4b39' }}
      >
        <MDBIcon className="me-2" fab icon="google" />{' '}
        {i18n.t('pages|loginpage|google-signin-text')}
      </MDBBtn>
    </AuthCon>
  );
};

export const AuthWrapper = ({
  children,
  fallback,
}: React.PropsWithChildren<{ fallback: JSX.Element }>): JSX.Element => {
  const { status, data: signInCheckResult } = useSigninCheck();

  if (!children) {
    throw new Error('Children must be provided');
  }
  if (status === 'loading') {
  } else if (signInCheckResult.signedIn === true) {
    return children as JSX.Element;
  }

  return fallback;
};

export const Auth = () => {
  const { status, data: signinResult } = useSigninCheck();

  if (status === 'loading') {
    //return <LoadingSpinner />;
  }

  const { signedIn, user } = signinResult;

  if (signedIn === true) {
    //return <UserDetails user={user} />;
  } else {
    //return <SignInForm />;
  }
};
