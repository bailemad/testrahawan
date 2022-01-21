import i18n from '@/Config/Locale/i18n';
import { logging } from '@/Config/logging';
import { updatePassword } from 'firebase/auth';
import { MDBValidation, MDBInput, MDBBtn } from 'mdb5-design-system';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from 'reactfire';
import { AuthCon } from '.';
import { ErrorText } from '@/Views/errorText';

export const ChangePass = () => {
  const [changing, setChanging] = useState<boolean>(false);

  // User State
  const [passChange, setPassChange] = useState({
    old: '',
    password: '',
    confirm: '',
    error: '',
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (e: React.ChangeEvent<any>) => {
    setPassChange({
      ...passChange,
      [e.target.name]: e.target.value,
      error: '',
    });
  };
  const navigate = useNavigate();
  const auth = useAuth();

  const passwordChange = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (passChange.password !== passChange.confirm) {
      setPassChange({
        ...passChange,
        error: 'Make sure your passwords are matching',
      });
      return;
    }
    // console.log(password);
    setChanging(true);
    //const user =;
    if (auth.currentUser) {
      await updatePassword(auth.currentUser, passChange.password)
        .then((result) => {
          logging.info('Password change successful. ');
          navigate(`/`);
        })
        .catch((error) => {
          //logging.error(error);
          setChanging(false);
          setPassChange({
            ...passChange,
            error: error.message,
          });
        });
    }
  };
  if (auth.currentUser?.providerData[0]?.providerId !== 'password') {
    navigate(`/`);
  }
  return (
    <AuthCon header={`${i18n.t('pages|changepasspage|changepasspage-title')}`}>
      <MDBValidation className="row g-3" noValidate>
        <MDBInput
          autoComplete="old-password"
          label={`${i18n.t('pages|changepasspage|passwordcurrent-label')}`}
          type="password"
          name="oldPassword"
          id="oldPassword"
          onChange={handleChange}
          value={passChange.old}
          size="lg"
          required
          validation={`${i18n.t(
            'pages|changepasspage|passwordcurrent-validation',
          )}`}
          invalid
        />
        <MDBInput
          autoComplete="new-password"
          label={`${i18n.t('pages|changepasspage|password-label')}`}
          type="password"
          name="password"
          id="password"
          onChange={handleChange}
          value={passChange.password}
          size="lg"
          required
          validation={`${i18n.t('pages|changepasspage|password-validation')}`}
          invalid
        />
        <MDBInput
          autoComplete="new-password"
          label={`${i18n.t('pages|changepasspage|passwordconfirm-label')}`}
          type="password"
          name="confirm"
          id="confirm"
          onChange={handleChange}
          value={passChange.confirm}
          size="lg"
          required
          validation={`${i18n.t(
            'pages|changepasspage|passwordconfirm-validation',
          )}`}
          invalid
        />
        <div className="d-grid gap-2 d-md-block">
          <MDBBtn
            disabled={changing}
            active
            color="secondary"
            onClick={passwordChange}
          >
            {i18n.t('pages|changepasspage|changepass-btn-text')}
          </MDBBtn>
        </div>
      </MDBValidation>

      <ErrorText error={passChange.error} />
    </AuthCon>
  );
};
