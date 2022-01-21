import React, { useState } from 'react';
import { useFormik } from 'formik';
import { AuthCon } from '.';
import * as yup from 'yup';
import { MDBBtn, MDBIcon, MDBInput, MDBValidation } from 'mdb5-design-system';
import i18n from '@/Config/Locale/i18n';
import { fixLangPagePath } from '@/Utils/Function';
import { SignInWithSocialMedia } from '@/Modules';
import { AuthProvider, signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from 'reactfire';
import { Providers } from '@/Config/firebase';
import { ErrorText } from '@/Views';

interface IFormValues {
  email: string;
  password: string;
}

export const LoginFormik = () => {
  const [authenticating, setAuthenticating] = useState<boolean>(false);
  const navigate = useNavigate();
  const auth = useAuth();
  const [user, setUser] = useState({
    email: '',
    password: '',
    error: '',
  });

  // Note that we have to initialize ALL of fields with values. These
  // could come from props, but since we don’t want to prefill this form,
  // we just use an empty string. If we don’t do this, React will yell
  // at us.
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: yup.object({
      email: yup.string().email('Invalid email address').required('Required'),
      password: yup.string().required('Required'),
    }),
    onSubmit: async (values) => {
      console.log(values);
      setUser({
        email: values.email,
        password: values.password,
        error: '',
      });
      setAuthenticating(true);
      await signInWithEmailAndPassword(auth, values.email, values.password)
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
        })
        .catch((error) => {
          //logging.error(error);
          setAuthenticating(false);
          setUser({
            ...user,
            error: error.message,
          });
        });
    },
  });
  const signInSocialMedia = async (prodvier: AuthProvider) => {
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
      <MDBValidation
        className="row g-3"
        noValidate
        onSubmit={formik.handleSubmit}
      >
        <div className="col-md-6">
          <MDBInput
            label={`${i18n.t('pages|loginpage|email-label')}`}
            id="email"
            type="email"
            name="email"
            onChange={formik.handleChange}
            value={formik.values.email}
            size="lg"
            required
            invalid
          />
        </div>
        <div className="col-md-6">
          <MDBInput
            label={`${i18n.t('pages|loginpage|password-label')}`}
            type="password"
            name="password"
            id="password"
            onChange={formik.handleChange}
            value={formik.values.password}
            size="lg"
            required
            invalid
          />
        </div>

        <div className="col-12">
          <MDBBtn type="submit" color="secondary" disabled={authenticating}>
            {i18n.t('pages|loginpage|signin-btn-text')}
          </MDBBtn>
        </div>
      </MDBValidation>
      <br />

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
      {(formik.touched.email && formik.errors.email) ||
      (formik.touched.password && formik.errors.password) ? (
        <div className="note note-danger">
          <strong>Error: {''}</strong>
          <ul>
            <li>{formik.errors.email}</li>
            <li>{formik.errors.password}</li>
          </ul>
        </div>
      ) : null}
      <ErrorText error={user.error} />
      <hr className="bg-info m-3" />
      <MDBBtn
        // disabled={authenticating}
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
