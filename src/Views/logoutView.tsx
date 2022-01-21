import i18n from '@/Config/Locale/i18n';
import { Auth } from 'firebase/auth';
import {
  MDBBtn,
  MDBPopover,
  MDBPopoverBody,
  MDBPopoverHeader,
} from 'mdb5-design-system';
import { useAuth } from 'reactfire';

// import { PageLink } from './pageLink';
export const LogoutView = () => {
  const auth = useAuth();
  const signOut = (auth: Auth) =>
    auth.signOut().then(() => console.log('signed out'));
  return (
    <>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M17.5 6.5c0 3-2.5 5.5-5.5 5.5S6.5 9.5 6.5 6.5 9 1 12 1s5.5 2.5 5.5 5.5zm-3 0C14.5 5.1 13.4 4 12 4S9.5 5.1 9.5 6.5 10.6 9 12 9s2.5-1.1 2.5-2.5zM3 20c0-3.3 2.7-6 6-6h6c3.3 0 6 2.7 6 6v3h-3v-3c0-1.7-1.4-3-3-3H9c-1.6 0-3 1.3-3 3v3H3v-3z"
          fill="currentColor"
        ></path>
      </svg>
      <MDBPopover
        size="lg"
        color="link"
        btnChildren={i18n.t('routes|logout|title')}
        dismiss
      >
        <MDBPopoverHeader>{i18n.t('routes|logout|title')}</MDBPopoverHeader>
        <MDBPopoverBody>
          <MDBBtn color="link" onClick={() => signOut(auth)}>
            <span className="d-md-inline-flex p-2 m-1">
              {i18n.t('routes|logout|title')}
            </span>
          </MDBBtn>
        </MDBPopoverBody>
      </MDBPopover>
    </>
  );
};
