import { logging } from '@/Config/logging';
import { useNavigate } from 'react-router-dom';
import { useSigninCheck } from 'reactfire';

export interface IAuthRouteProps {}

export const AuthRoute: React.FunctionComponent<IAuthRouteProps> = (
  authRouteProps,
) => {
  const navigate = useNavigate();
  const { status, data: signinResult } = useSigninCheck();
  const { signedIn, user } = signinResult;

  if (!signedIn) {
    logging.warn('No user detected, redirecting');
    navigate('/login');
  }
  return (
    <>
      <div>{authRouteProps.children}</div>
    </>
  );
};
