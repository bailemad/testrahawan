import i18n from '@/Config/Locale/i18n';
import { logging } from '@/Config/logging';
import { sendPasswordResetEmail } from 'firebase/auth';
import { MDBBtn, MDBInput, MDBValidation } from 'mdb5-design-system';
import { useState } from 'react';
import { useAuth } from 'reactfire';
import { AuthCon } from '.';
import { ErrorText } from '@/Views/errorText';

export const Forgot = () => {
  const [sending, setSending] = useState<boolean>(false);
  const [sent, setSent] = useState<boolean>(false);
  // User State
  const [forgetEmail, setForgetEmail] = useState({
    email: '',
    error: '',
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (e: React.ChangeEvent<any>) => {
    setForgetEmail({
      ...forgetEmail,
      [e.target.name]: e.target.value,
      error: '',
    });
  };
  const auth = useAuth();

  const resetPassword = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    // console.log(password);
    setSending(true);

    await sendPasswordResetEmail(auth, forgetEmail.email)
      .then((result) => {
        logging.info('Password change successful. ');
        setSent(true);
        setSending(false);
      })
      .catch((error) => {
        //logging.error(error);
        setSending(false);
        setForgetEmail({
          ...forgetEmail,
          error: error.message,
        });
      });
  };
  return (
    <AuthCon header={`${i18n.t('pages|forgetpage|forgetpage-title')}`}>
      {sent ? (
        <p>{i18n.t('pages|forgetpage|sendrest-label')}</p>
      ) : (
        <>
          <MDBValidation className="row g-3" noValidate>
            <MDBInput
              label={`${i18n.t('pages|forgetpage|email-label')}`}
              id="email"
              type="email"
              name="email"
              value={forgetEmail.email}
              onChange={handleChange}
              size="lg"
              required
              validation={`${i18n.t('pages|forgetpage|email-validation')}`}
              invalid
            />

            <div className="d-grid gap-2 d-md-block">
              <MDBBtn
                disabled={sending}
                active
                color="secondary"
                onClick={resetPassword}
              >
                {i18n.t('pages|forgetpage|sendrest-btn-text')}
              </MDBBtn>
            </div>
          </MDBValidation>
          <ErrorText error={forgetEmail.error} />
        </>
      )}
    </AuthCon>
  );
};
