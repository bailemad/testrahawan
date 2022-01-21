import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, useSigninCheck } from 'reactfire';
import { signInWithEmailAndPassword, AuthProvider } from 'firebase/auth';
import { MDBValidation, MDBInput, MDBBtn, MDBIcon } from 'mdb5-design-system';
import { Providers } from '@/Config/firebase';
import { SignInWithSocialMedia } from '@/Modules';
import { AuthCon } from '.';
import { ErrorText } from '@/Views/errorText';
import i18n from '@/Config/Locale/i18n';
import { fixLangPagePath } from '@/Utils/Function';
import { omit } from 'lodash';

export const Login = () => {
  const [authenticating, setAuthenticating] = useState<boolean>(false);
  // User State
  const [user, setUser] = useState({
    email: '',
    password: '',
    error: '',
  });
  const [formValue, setFormValue] = useState({
    fname: '',
    lname: '',
    email: '',
    city: '',
    state: '',
    zip: '',
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChange = (e: any) => {
    setFormValue({ ...formValue, [e.target.name]: e.target.value });
  };
  const validate = (
    event: React.ChangeEvent<HTMLInputElement>,
    name: string,
    value: string,
  ) => {
    //A function to validate each input values
    //console.log(value);
    switch (name) {
      case 'email':
        if (
          !new RegExp(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
          ).test(value)
        ) {
          setUser({
            ...user,
            error: 'Enter a valid email address',
          });
        }
        console.log(user.error);
        break;

      case 'password':
        if (
          !new RegExp(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/).test(value)
        ) {
          console.log(user.error);
          setUser({
            ...user,
            error:
              'Password should contains atleast 8 charaters and containing uppercase,lowercase and numbers',
          });
        }
        break;

      default:
        break;
    }
  };
  // onChange function
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.persist();
    validate(e, e.target.name, e.target.value);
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
    if (user.email.length < 0 || user.password.length < 0) {
      return;
    }
    if (user.email === '' || user.password === '') {
      return;
    }
    if (event) event.preventDefault();

    if (
      Object.keys(user.error).length === 0 &&
      Object.keys(user).length !== 0
    ) {
      console.log('no Error');
    } else {
      alert('There is an Error!');
    }
    if (user.error !== '')
      setUser({
        ...user,
        error: '',
      });
    //event.preventDefault();
    // console.log(password);
    setAuthenticating(true);
    await signInWithEmailAndPassword(auth, user.email, user.password)
      .then((result) => {
        //logging.info(result);
        if (!result.user.emailVerified) {
          setAuthenticating(false);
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
        setAuthenticating(false);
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
    <AuthCon header={`${i18n.t('pages|loginpage|loginpage-title')}`}>
      <MDBValidation className="row g-3" noValidate>
        <div className="col-md-6">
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
        </div>
        <div className="col-md-6">
          <MDBInput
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
        </div>

        <div className="col-12">
          <MDBBtn
            disabled={authenticating}
            active
            color="secondary"
            onClick={signInEmailAndPassword}
          >
            {i18n.t('pages|loginpage|signin-btn-text')}
          </MDBBtn>
          {/* <MDBBtn type="submit">Submit form</MDBBtn> */}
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
