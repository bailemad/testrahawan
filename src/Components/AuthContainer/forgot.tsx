import { logging } from '@/Config/logging';
import { sendPasswordResetEmail } from 'firebase/auth';
import { MDBBtn, MDBInput, MDBValidation } from 'mdb5-design-system';
import { useState } from 'react';
import { useAuth } from 'reactfire';
import { AuthCon } from '.';
import { ErrorText } from '../Error/errorText';

export const Forget = () => {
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
    <AuthCon header="Send Password Reset">
      {sent ? (
        <p>A link has been sent to your email with instructions.</p>
      ) : (
        <>
          <MDBValidation className="row g-3" noValidate>
            <MDBInput
              label="Email Address"
              id="email"
              type="email"
              name="email"
              value={forgetEmail.email}
              onChange={handleChange}
              size="lg"
              required
              validation="Please provide email"
              invalid
            />

            <div className="d-grid gap-2 d-md-block">
              <MDBBtn
                disabled={sending}
                active
                color="secondary"
                onClick={resetPassword}
              >
                Send Reset
              </MDBBtn>
            </div>
          </MDBValidation>
          <ErrorText error={forgetEmail.error} />
        </>
      )}
    </AuthCon>
  );
};
